"use client";

import Image from "next/image";
import task from "./../../assets/images/task.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import { firestoreDB } from "@/lib/firebaseConfig";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";

//สร้างประเภทข้อมูลแบบ Task
type Task = {
  id: string;
  created_at: string;
  title: string;
  detail: string;
  image_url: string;
  is_completed: boolean;
  update_at: string;
};

export default function Page() {
  //สร้างตัวแปร state สำหรับเก็บรายการงานทั้งหมด
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    //ดึงข้อมูลรายการงานทั้งหมดจาก Firebase
    const fetchTasks = async () => {
      try {
        //ดึงข้อมูลมา
        const data = await getDocs(collection(firestoreDB, "task"));

        //เอาข้อมูลที่ดึงมาไปกำหนดให้กับ state: tasks
        setTasks(
          data.docs.map((doc) => ({
            id: doc.id,
            title: doc.data().title,
            detail: doc.data().detail,
            image_url: doc.data().image_url,
            is_completed: doc.data().is_completed,
            created_at: doc.data().created_at?.toDate() ?? null,
            update_at: doc.data().update_at?.toDate() ?? null,
          }))
        );
      } catch (error) {
        alert("เกิดข้อผิดพลาดในการดึงข้อมูล กรุณาลองใหม่อีกครั้ง");
        console.log(error);
        throw error;
      }
    };

    fetchTasks();
  }, []);

  //สร้าง function เพื่อควบคุมการทำงานของการคลิกปุ่มลบ เพื่อลบข้อมูลออกจาก Firebase
  const handleDeleteClick = async (id: string) => {
    //ก่อนลบ ให้แสดง confirm dialog ถามผู้ใช้ก่อน
    if (confirm("คุณแน่ใจหรือว่าต้องการลบงานนี้?")) {
      try {
        //ลบข้อมูลออกจาก Firebase
        await deleteDoc(doc(firestoreDB, "task", id));

        //ลบข้อมูลใน state: tasks ออกด้วย
        setTasks(tasks.filter((task) => task.id !== id));

        alert("ลบข้อมูลเรียบร้อยแล้ว");
      } catch (error) {
        alert("เกิดข้อผิดพลาดในการลบข้อมูล กรุณาลองใหม่อีกครั้ง");
        console.log(error);
        throw error;
      }
    }
  };

  return (
    <>
      <div className="flex flex-col items-center">
        {/* ส่วนบน */}
        <Image className="mt-20" src={task} alt="Task" width={120} />

        <h1 className="mt-8 text-2xl font-bold text-blue-700">
          Manage Task App
        </h1>

        <h1 className="mt-2 text-lg text-blue-700">บริการจัดการงานที่ทำ</h1>

        {/* ส่วนปุ่มเพิ่มงาน */}
        <div className="w-10/12 flex justify-end">
          <Link
            href="/add-task"
            className="mt-5 text-white bg-blue-500 
                          px-8 py-2 rounded
                            hover:bg-blue-700 "
          >
            เพิ่มงาน
          </Link>
        </div>

        {/* ส่วนแสดงรายการงานทั้งหมด */}
        <div className="w-10/12 flex mt-5">
          <table className="w-full">
            {/* หัวตาราง */}
            <thead>
              <tr className="text-center border font-bold bg-gray-300">
                <td className="border p-2">รูป</td>
                <td className="border p-2">งานที่ต้องทำ</td>
                <td className="border p-2">รายละเอียดงาน</td>
                <td className="border p-2">สถานะ</td>
                <td className="border p-2">วันที่เพิ่ม</td>
                <td className="border p-2">วันที่แก้ไข</td>
                <td className="border p-2">ACTION</td>
              </tr>
            </thead>
            {/* เนื้อหาในตาราง */}
            <tbody>
              {/* วนลูปเอาข้อมูลที่อยู่ใน state: tasks มาแสดงในตารางทีละแถว */}
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td className="border p-2 text-center">
                    {task.image_url ? (
                      <Image
                        className="mx-auto"
                        src={task.image_url}
                        alt={task.title}
                        width={50}
                        height={50}
                      />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="border p-2">{task.title}</td>
                  <td className="border p-2">{task.detail}</td>
                  <td className="border p-2 text-center">
                    {task.is_completed == true ? "✅สำเร็จ" : "❌ไม่สำเร็จ"}
                  </td>
                  <td className="border p-2">
                    {new Date(task.created_at).toLocaleString()}
                  </td>
                  <td className="border p-2">
                    {new Date(task.update_at).toLocaleString()}
                  </td>
                  <td className="border p-2 text-center">
                    <Link
                      className="text-green-500 mr-5 hover:text-green-700"
                      href={`/updatetask/${task.id}`}
                    >
                      แก้ไข
                    </Link>
                    <button
                      onClick={() => handleDeleteClick(task.id)}
                      className="text-red-500 cursor-pointer hover:text-red-700"
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ส่วน Footer*/}
        <Footer />
      </div>
    </>
  );
}
