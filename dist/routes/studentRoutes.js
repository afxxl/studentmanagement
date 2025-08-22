"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const DependencyInjector_1 = require("../di/DependencyInjector");
const router = express_1.default.Router();
const studentController = DependencyInjector_1.DependencyInjector.getStudentController();
router.get('/', (req, res) => studentController.getStudents(req, res));
router.post('/', (req, res) => studentController.createStudent(req, res));
router.put('/:id', (req, res) => studentController.updateStudent(req, res));
router.delete('/:id', (req, res) => studentController.deleteStudent(req, res));
exports.default = router;
