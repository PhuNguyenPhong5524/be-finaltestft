import TeacherModel from "../models/teacher.js";
import UserModel from "../models/user.js";

// ✅ sinh mã GV an toàn hơn
const generateTeacherCode = () => {
  return "GV" + Math.floor(1000000000 + Math.random() * 9000000000);
};

export const createTeacher = async (req, res) => {
  try {
    const {
      email,
      name,
      phoneNumber,
      address,
      identity,
      dob,
      teacherPositionsId,
      degrees
    } = req.body;

    // validate
    if (!email || !name )
      return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });

    if (!Array.isArray(teacherPositionsId) || !teacherPositionsId.length)
      return res.status(400).json({ message: "Thiếu chức danh giáo viên" });

    // check email
    if (await UserModel.findOne({ email }))
      return res.status(400).json({ message: "Email đã tồn tại" });

    // create user
    const user = await UserModel.create({
      email,
      name,
      phoneNumber,
      address,
      identity,
      dob,
      role: "TEACHER"
    });

    // generate code
    let code;
    do {
      code = generateTeacherCode();
    } while (await TeacherModel.exists({ code }));

    // create teacher
    const teacher = await TeacherModel.create({
      userId: user._id,
      code,
      teacherPositionsId,
      degrees: degrees ?? []
    });

    return res.status(201).json({
      message: "Tạo giáo viên thành công",
      teacher
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Lỗi server" });
  }
};

export const getAllTeachers = async (req, res) => {
  try {

    const { page = 1, limit = 10, search } = req.query;
    const skip = (page - 1) * limit;
    const filter = {isDeleted: false};

    if(search){
      const users = await UserModel.find({
        name: { $regex: search.trim(), $options: "i" }
      }).select("_id");

      filter.userId = { $in: users.map((u) => u._id) };
    }

    const teachers = await TeacherModel.find(filter)
      .populate({
        path: "userId",
        select: "name email phoneNumber address"
      })
      .populate({
        path: "teacherPositionsId",
        select: "name code"
      }).skip(skip).limit(Number(limit));
      
    const totalTeachers = await TeacherModel.countDocuments(filter);
      // console.log(JSON.stringify(teachers, null, 2));
    const result = teachers.map((t) => ({
      _id: t._id,
      code: t.code,
      name: t.userId?.name,
      email: t.userId?.email,
      phoneNumber: t.userId?.phoneNumber,
      address: t.userId?.address,
      isActive: t.isActive,
      teacherPositionsId: t.teacherPositionsId.map((p) => p.name),
      degrees: t.degrees.map((d) => ({
        type: d.type,
        school: d.school
      }))
    }));

    res.status(200).json({
      message: "Lấy danh sách giáo viên thành công",
      data: result,
      page: Number(page),
      limit: Number(limit),
      totalTeachers
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
