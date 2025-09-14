import StudentService from "../services/studentService.js";

class StudentController {
    
    async getStudents(req, res) {
        const students = await StudentService.getAll();

        res.json(students);
    }

    async getStudentById(req, res) {
        const { id } = req.params;

        try {
           const student = await StudentService.getStudentById(id);
           
           if(!student){
             return res.status(404).json({message: "Student not found!"});
           }
           res.status(200).json(student);
        } catch(error) {
            res.status(500).json({ error: error.message });
        }
    }

    async createStudent(req, res) {
        const { name, course } = req.body;
        
        try {
            const student = await StudentService.create( { name, course });

            res.status(201).json(student);
        } catch(error) {

            res.status(500).json({ error: error.message });
        }
    }

    async updateStudent(req, res){
        const { id } = req.params;
        const { name, course } = req.body;

        try {
            const student = await StudentService.getStudentById(id);
           
             if(!student){
              return res.status(404).json({message: "Student not found!"});
            }

            const updatedStudent = await StudentService.update(id, { name, course });

            res.status(200).json(updatedStudent);
        } catch(error) {
            
            res.status(500).json({ error: error.message });
        }
    }

    async deleteStudent(req, res) {
        const { id } = req.params;

        try {
             const student = await StudentService.getStudentById(id);
           
             if(!student){
              return res.status(404).json({message: "Student not found!"});
            }

            await StudentService.delete(id);

            res.status(200).json({ message: "Student deleted!"});
        } catch (error) {

            res.status(500).json({ error: "Student not found!"});
        }
    }
}

export default new StudentController();

