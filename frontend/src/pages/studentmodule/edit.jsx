import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/api.js";


function Edit() {

  const navigate = useNavigate();
  const { id } = useParams();
  const [getstudent, setstudent] = useState([]);
  const [getfullname, setfullname] = useState("");
  const [getemail, setemail] = useState("");
  const [getage, setage] = useState("");
  const [getprofileimg, setprofileimg] = useState("");

  useEffect(() => {

    api.get(`/student/edit/${id}`).then(
      response => {
        let studentdata = response.data.data;
        setfullname(studentdata.fullname);
        setemail(studentdata.email);
        setage(studentdata.age);
      }
    );
  }, [id]);

  const updateaction = async (e) => {
    e.preventDefault();

    try {

      const repsonse = await api.put(`/student/update/${id}`, {

        fullname: getfullname,
        email: getemail,
        age: getage,
        profileimage: getprofileimg,
      });
      alert("Data Updated Successfully");
      navigate('/');

    }
    catch (error) {
      console.error("error: " + error);
    }


  }

  return (
    <>
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">Edit User</h4>
              </div>
              <div className="card-body p-4">
                <form onSubmit={updateaction}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" placeholder="Enter full name" onChange={(e) => setfullname(e.target.value)} value={getfullname} />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="Enter email" onChange={(e) => setemail(e.target.value)} value={getemail} />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" className="form-control" placeholder="Enter age" min="1" onChange={(e) => setage(e.target.value)} value={getage} />
                  </div>

                  {/* <div className="mb-4">
                    <label className="form-label">Profile Image</label>
                    <input type="file" className="form-control" accept="image/*" />
                  </div> */}

                  <div className="d-flex justify-content-end gap-2">
                    <button type="submit" className="btn btn-success w-100">Update User</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Edit;