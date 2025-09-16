

import { useState } from "react";

type CourseStore = {
    code: string;
    nameTH: string;
    nameEN: string;
    credits: number;
    instructor: string;
    grade: string;
};

function Grade() {
    const [code, setCode] = useState("");
    const [nameTH, setNameTH] = useState("");
    const [nameEN, setNameEN] = useState("");
    const [credits, setCredits] = useState<number>(0);
    const [instructor, setInstructor] = useState("");
    const [grade, setGrade] = useState("");
    const [courses, setCourses] = useState<CourseStore[]>([]);
    const [droppedCourses, setDroppedCourses] = useState<CourseStore[]>([]);

    const addCourse = () => {
        if (!code.trim() || !nameTH.trim() || !nameEN.trim() || !instructor.trim() || !grade.trim() || credits <= 0) return;
        setCourses([
            ...courses,
            { code, nameTH, nameEN, credits, instructor, grade }
        ]);
        setCode("");
        setNameTH("");
        setNameEN("");
        setCredits(0);
        setInstructor("");
        setGrade("");
    };

    const dropCourse = (index: number) => {
        const courseToDrop = courses[index];
        setDroppedCourses([...droppedCourses, courseToDrop]);
        setCourses(courses.filter((_, i) => i !== index));
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>ระบบลงทะเบียนและถอนรายวิชา</h1>
            <div style={{ marginBottom: "20px" }}>
                <input type="text" value={code} onChange={e => setCode(e.target.value)} placeholder="รหัสวิชา" />
                <input type="text" value={nameTH} onChange={e => setNameTH(e.target.value)} placeholder="ชื่อวิชา (ภาษาไทย)" />
                <input type="text" value={nameEN} onChange={e => setNameEN(e.target.value)} placeholder="ชื่อวิชา (ภาษาอังกฤษ)" />
                <input type="number" value={credits || ""} onChange={e => setCredits(Number(e.target.value))} placeholder="จำนวนหน่วยกิต" min={0} />
                <input type="text" value={instructor} onChange={e => setInstructor(e.target.value)} placeholder="ชื่ออาจารย์ผู้สอน" />
                <select className="grade-select" value={grade} onChange={e => setGrade(e.target.value)}>
                    <option value="">เลือกเกรด</option>
                    <option value="A">A (ดีมาก)</option>
                    <option value="B">B (ดี)</option>
                    <option value="C">C (พอใช้)</option>
                    <option value="D">D (ผ่าน)</option>
                    <option value="F">F (ตก)</option>
                </select>
                <button onClick={addCourse}>เพิ่มรายวิชา</button>
            </div>
            <h2>รายวิชาที่ลงทะเบียน</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {courses.map((course, index) => (
                    <li key={index} style={{ margin: "5px 0" }}>
                        {course.code} | {course.nameTH} ({course.nameEN}) | {course.credits} หน่วยกิต | อ. {course.instructor} | เกรด: {course.grade}
                        <button style={{ marginLeft: "10px" }} onClick={() => dropCourse(index)}>
                            ถอนรายวิชา
                        </button>
                    </li>
                ))}
            </ul>
            <h2>รายวิชาที่ถอนแล้ว</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {droppedCourses.map((course, index) => (
                    <li key={index} style={{ margin: "5px 0" }}>
                        {course.code} | {course.nameTH} ({course.nameEN}) | {course.credits} หน่วยกิต | อ. {course.instructor} | เกรด: {course.grade}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Grade;