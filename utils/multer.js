/* eslint-disable prettier/prettier */
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import fs from "fs";

export const ensureDirExists = (folder) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
};


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder  = path.join(__dirname, "../uploads/images");
    ensureDirExists(folder);
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedFileTypes = {
    images: ["image/jpeg", "image/jpg", "image/png", "image/gif"],
  };

  if (
    !allowedFileTypes.images.includes(file.mimetype)
  ) {
    return cb(
      new Error("Invalid file type. Only images (JPG, PNG, GIF) are allowed."),
      false
    );
  }
  cb(null, true);
};
const upload = multer({ storage, fileFilter });

export default upload
