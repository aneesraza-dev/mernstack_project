import { useState } from "react";
import api from "../../api/api.js";
import { useNavigate } from "react-router-dom";




function Create() {

  const navigate = useNavigate();
  const [getfullname, setfullname] = useState("");
  const [getemail, setemail] = useState("");
  const [getage, setage] = useState("");
  const [getprofileimg, setprofileimg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // name ,age,email,profileimage

      const formdata = new FormData();
      formdata.append("fullname", getfullname);
      formdata.append("email", getemail);
      formdata.append("age", getage);
      formdata.append("profileimage", getprofileimg);

      const response = await api.post('/student/create', formdata);
      // await api.post('/student/create', {

      //   fullname: getfullname,
      //   email: getemail,
      //   age: getage,
      //   profileimage: getprofileimg,
      // });
      // ,{
      // "name":getfullname,
      // "email":getemail,
      // "age":getage,
      // "profileimage":getprofileimg,
      if (response.data.status == 200) {
        alert("Data Created Successfully");
        navigate('/');

      } else {
        console.log("error:" + JSON.stringify(response.data.message));
      }
    } catch (error) {
      console.error("error: ", error);
    }



  }











  return (
    <>
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">Create New User</h4>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input type="text" onChange={(e) => setfullname(e.target.value)} value={getfullname} className="form-control" placeholder="Enter full name" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" onChange={(e) => setemail(e.target.value)} value={getemail} className="form-control" placeholder="Enter email" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" onChange={(e) => setage(e.target.value)} value={getage} className="form-control" placeholder="Enter age" min="1" />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Profile Image</label>
                    <input type="file" onChange={(e) => setprofileimg(e.target.files[0])} className="form-control" accept="image/*" />
                  </div>

                  <div className="d-flex justify-content-center gap-2 ">
                    <button type="submit" className="btn btn-success w-100">Create</button>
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

export default Create;