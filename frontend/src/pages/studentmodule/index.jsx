import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api.js";



function Index() {
  const [getstudent, setstudent] = useState([]);
  const deleteaction = async (id)=>{
    try{
      await api.delete(`/student/delete/${id}`).then(
        response=>{
          console.log("output: "+response);
        }
      );

    }
    catch(error){
      console.error("error :"+error);
    }
  }


  useEffect(() => {

    api.get("/student/").then(
      response => {

        setstudent(response.data.data);
      }
    );
  });




  return (
    <>
      <div className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">All Users</h2>
          <Link to="/create" className="btn btn-success">Insert Record</Link>
        </div>

        <div className="card shadow-sm">
          <div className="card-body p-0">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-success">
                <tr>
                  <th>#</th>
                  <th>Profile</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {
                  getstudent.map((student, index) => (
                    <tr>
                      <td>{index+1}</td>
                      <td><img src={`http://localhost:5000/`+student.profileimage} className="rounded-circle" width="45" height="45" alt="avatar" /></td>
                      <td>{student.fullname}</td>
                      <td>{student.email}</td>
                      <td>{student.age}</td>
                      <td className="text-end d-flex gap-2">
                        <Link to={`edit/${student._id}`} className="btn btn-sm btn-primary">Edit</Link>
                        <button onClick={()=>deleteaction(student._id)} className="btn btn-sm btn-dark">Delete</button>
                      </td>
                    </tr>
                  ))
                }


              </tbody>
            </table>
          </div>
        </div>
      </div>

    </>
  );
}


export default Index;