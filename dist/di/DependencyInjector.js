"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DependencyInjector = void 0;
const StudentService_1 = require("../services/StudentService");
const StudentController_1 = require("../controllers/StudentController");
class DependencyInjector {
    static getStudentController() {
        return DependencyInjector.studentController;
    }
}
exports.DependencyInjector = DependencyInjector;
DependencyInjector.studentService = new StudentService_1.StudentService();
DependencyInjector.studentController = new StudentController_1.StudentController(DependencyInjector.studentService);
