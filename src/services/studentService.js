import prisma from "../config/prisma.js";

class StudentService {
    
    async getAll() {
        return prisma.student.findMany();
    }

    async getStudentById(id){
        return prisma.student.findUnique({
            where: { id: parseInt(id) },
        });
    }

    async create(data) {
        return prisma.student.create({ data });
    }


    async update(id, data) {
        return prisma.student.update({
            where: {
                 id: parseInt(id) 
            },
            data
        })
    }

    async delete(id){
         return prisma.student.delete({
            where: { id: parseInt(id) },
        });
    }
}

export default new StudentService();