import TeacherPosition from "../models/teacherPosition.js";

export const createTeacherPosition = async (req, res) => {
  try {
    const { name, code, des, isActive } = req.body;

    // Check dữ liệu bắt buộc
    if (!name || !code) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ tên và code"
      });
    }
    
    // Check bắt buộc
      if (!name || !code || typeof isActive !== "boolean") {
        return res.status(400).json({
          message: "Vui lòng nhập đầy đủ mã, tên và trạng thái"
        });
      }

    // Check code không được trùng
    const existCode = await TeacherPosition.findOne({ code });
    if (existCode) {
      return res.status(400).json({
        message: "Mã vị trí giáo viên đã tồn tại"
      });
    }
    
    const isActiveParsed =
      isActive === true || isActive === "true";

    // Tạo Teacher Position
    const newTeacherPosition = await TeacherPosition.create({
      name,
      code,
      des,
      isActive: isActiveParsed
    });

    res.status(201).json({
      message: "Vị trí của giáo viên được tạo thành công!",
      teacherPosition: newTeacherPosition
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getAllTeacherPositions = async (req, res) => {
  try {
    const teacherPositions = await TeacherPosition.find({});
    res.status(200).json(
      {
        message: "Danh sách vị trí công tác của giáo viên!",
        teacherPositions
      }
    );
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};