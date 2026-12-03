import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api.js";

function Edit() {

  const { id } = useParams();
  const [getstudent, setstudent] = useState([]);

  useEffect(() => {

    api.get(`/student/edit/${id}`).then(
      response => {

        setstudent(response.data.data);
      }
    );
  });


  return (
    <>
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Edit User</h4>
              </div>
              <div className="card-body p-4">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" placeholder="Enter full name" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="Enter email" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" className="form-control" placeholder="Enter age" min="1" />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Profile Image</label>
                    <input type="file" className="form-control" accept="image/*" />
                  </div>

                  <div className="d-flex justify-content-end gap-2">
                    <a href="index.html" className="btn btn-secondary">Cancel</a>
                    <button type="submit" className="btn btn-primary">Update User</button>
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