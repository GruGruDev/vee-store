import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
// Cần import deleteObject để xóa file khỏi Storage
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { db, storage } from "./config";

const PRODUCTS_COLLECTION = "products";

// ===============================
// 🔍 READ - Lấy tất cả sản phẩm
// ===============================
export const getAllProducts = async () => {
  try {
    const q = query(
      collection(db, PRODUCTS_COLLECTION),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const products = [];

    querySnapshot.forEach((doc) => {
      products.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return products;
  } catch (error) {
    console.error("Lỗi khi lấy sản phẩm:", error);
    throw error;
  }
};

// ===============================
// ➕ CREATE - Thêm sản phẩm mới
// ===============================
export const createProduct = async (productData) => {
  try {
    const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
      ...productData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    console.log("✅ Đã thêm sản phẩm với ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Lỗi khi thêm sản phẩm:", error);
    throw error;
  }
};

// ===============================
// ✏️ UPDATE - Cập nhật sản phẩm (Đã thêm logic xóa ảnh cũ)
// ===============================
export const updateProduct = async (productId, productData) => {
  try {
    const productRef = doc(db, PRODUCTS_COLLECTION, productId);
    const oldDoc = await getDoc(productRef); // Lấy tài liệu cũ

    if (oldDoc.exists()) {
      const oldData = oldDoc.data();
      const oldImageUrls = oldData.imageUrls || [];
      const newImageUrls = productData.imageUrls || [];

      // 1. TÌM VÀ XÓA CÁC FILE BỊ GỠ BỎ (Orphaned Files)
      const filesToDelete = oldImageUrls.filter(
        (url) => !newImageUrls.includes(url)
      );

      const deletePromises = filesToDelete.map((url) => {
        // Chỉ xóa những URL là Firebase Storage URL
        if (url.includes("firebasestorage.googleapis.com")) {
          const imageRef = ref(storage, url); // ref(storage, url) hoạt động với full URL

          return deleteObject(imageRef)
            .then(() => console.log(`🗑️ Đã xóa file Storage: ${url}`))
            .catch((error) => {
              // Bỏ qua lỗi nếu file không tồn tại hoặc lỗi quyền
              console.warn(
                `Lỗi khi xóa file Storage (có thể đã bị xóa trước đó): ${url}`,
                error
              );
            });
        }
        return Promise.resolve();
      });

      await Promise.all(deletePromises);

      // 2. CẬP NHẬT TÀI LIỆU FIRESTORE
      await updateDoc(productRef, {
        ...productData,
        updatedAt: serverTimestamp(),
      });

      console.log("✅ Đã cập nhật sản phẩm và dọn dẹp Storage:", productId);
    } else {
      // FIX: Ném lỗi nếu tài liệu không tồn tại để AdminPage không báo cáo thành công sai
      throw new Error(
        `No document to update: Document with ID ${productId} does not exist.`
      );
    }
  } catch (error) {
    console.error("Lỗi khi cập nhật sản phẩm:", error);
    throw error;
  }
};

// ===============================
// 🗑️ DELETE - Xóa sản phẩm (Đã sửa để xóa ảnh khỏi Storage)
// ===============================
export const deleteProduct = async (productId) => {
  try {
    const productRef = doc(db, PRODUCTS_COLLECTION, productId);
    const productDoc = await getDoc(productRef);

    if (productDoc.exists()) {
      const productData = productDoc.data();
      // Lấy mảng URL (có thể là mảng rỗng nếu chưa có ảnh)
      const imageUrls = productData.imageUrls || [];

      // 1. XÓA CÁC FILE ẢNH TRONG FIREBASE STORAGE
      const deletePromises = imageUrls.map((url) => {
        // Chỉ xóa những URL là Firebase Storage URL
        if (url.includes("firebasestorage.googleapis.com")) {
          const imageRef = ref(storage, url);

          return deleteObject(imageRef).catch((error) => {
            // Bỏ qua lỗi nếu file không tồn tại (ví dụ: là URL bên ngoài)
            console.warn(
              `Lỗi khi xóa ảnh (có thể là link ngoài): ${url}`,
              error
            );
          });
        }
        return Promise.resolve();
      });

      // Chờ tất cả các file ảnh được xóa xong
      await Promise.all(deletePromises);
      console.log(`✅ Đã xử lý xóa ${imageUrls.length} file ảnh liên quan.`);

      // 2. XÓA BẢN GHI TRONG FIRESTORE
      await deleteDoc(productRef);
      console.log("✅ Đã xóa sản phẩm:", productId);
    } else {
      // FIX: Nếu tài liệu không tồn tại, ném ra lỗi để AdminPage chuyển sang chế độ thất bại
      throw new Error(
        `Document with ID ${productId} does not exist for deletion.`
      );
    }
  } catch (error) {
    console.error("Lỗi khi xóa sản phẩm:", error);
    throw error;
  }
};

// ===============================
// 📸 UPLOAD - Upload ảnh lên Storage
// ===============================
export const uploadImage = async (file) => {
  try {
    const timestamp = Date.now();
    const fileName = `products/${timestamp}_${file.name}`;
    const storageRef = ref(storage, fileName);

    // Upload file
    await uploadBytes(storageRef, file);

    // Lấy URL
    const downloadURL = await getDownloadURL(storageRef);
    console.log("✅ Đã upload ảnh:", downloadURL);

    return downloadURL;
  } catch (error) {
    console.error("Lỗi khi upload ảnh:", error);
    throw error;
  }
};

// ===============================
// 🔄 UPDATE STATUS - Đổi trạng thái
// ===============================
export const updateProductStatus = async (productId, status) => {
  try {
    const productRef = doc(db, PRODUCTS_COLLECTION, productId);
    await updateDoc(productRef, {
      status: status,
      updatedAt: serverTimestamp(),
    });

    console.log("✅ Đã cập nhật trạng thái:", productId);
  } catch (error) {
    console.error("Lỗi khi cập nhật trạng thái:", error);
    throw error;
  }
};
