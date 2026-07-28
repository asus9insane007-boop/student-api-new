exports.createCourse = async (req, res) => {
    res.json({
        message: "Course created"
    });
};


exports.getCourses = async (req, res) => {
    res.json([]);
};


exports.getCourseById = async (req, res) => {
    res.json({
        message: "Single course"
    });
};


exports.updateCourse = async (req, res) => {
    res.json({
        message: "Course updated"
    });
};


exports.deleteCourse = async (req, res) => {
    res.json({
        message: "Course deleted"
    });
};