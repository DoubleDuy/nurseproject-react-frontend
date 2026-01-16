import api from '@/lib/axios';

// ตัวอย่าง: Service สำหรับจัดการข้อมูลรายวิชา
export interface Course {
  id: number;
  code: string;
  name: string;
  credits: number;
  students: number;
  semester: string;
  section: string;
  cloCount: number;
}

export interface StudentGrade {
  id: number;
  studentId: string;
  name: string;
  midterm: number | null;
  final: number | null;
  assignment: number | null;
  total: number | null;
  grade: string;
}

// API functions สำหรับรายวิชา
export const courseService = {
  // ดึงรายวิชาทั้งหมด
  getAllCourses: async (): Promise<Course[]> => {
    const response = await api.get<Course[]>('/courses');
    return response.data;
  },

  // ดึงรายวิชาตาม ID
  getCourseById: async (id: number): Promise<Course> => {
    const response = await api.get<Course>(`/courses/${id}`);
    return response.data;
  },

  // สร้างรายวิชาใหม่
  createCourse: async (course: Omit<Course, 'id'>): Promise<Course> => {
    const response = await api.post<Course>('/courses', course);
    return response.data;
  },

  // อัปเดตรายวิชา
  updateCourse: async (id: number, course: Partial<Course>): Promise<Course> => {
    const response = await api.put<Course>(`/courses/${id}`, course);
    return response.data;
  },

  // ลบรายวิชา
  deleteCourse: async (id: number): Promise<void> => {
    await api.delete(`/courses/${id}`);
  },

  // ดึงผลการเรียนของนักศึกษาในรายวิชา
  getStudentGrades: async (courseId: number): Promise<StudentGrade[]> => {
    const response = await api.get<StudentGrade[]>(`/courses/${courseId}/grades`);
    return response.data;
  },

  // บันทึกผลการเรียน
  saveGrade: async (courseId: number, studentId: number, grade: Partial<StudentGrade>): Promise<StudentGrade> => {
    const response = await api.put<StudentGrade>(`/courses/${courseId}/grades/${studentId}`, grade);
    return response.data;
  },
};

