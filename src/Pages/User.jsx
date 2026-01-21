import React, { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUsers } from "../redux/userSlice";
import "./User.css";

const User = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      dispatch(addUsers(res.data));
    };

    fetchUsers();
  }, [dispatch]);

 return (
  <div className="users-page">
    <h2 className="users-title">Users</h2>

    <div className="users-container">
      {users.map((user) => (
        <div className="user-card" key={user.id}>
          <p><b>ID:</b> {user.id}</p>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Username:</b> {user.username}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Phone:</b> {user.phone}</p>
          <p><b>Website:</b> {user.website}</p>

          <h4>Address</h4>
          <p><b>Street:</b> {user.address.street}</p>
          <p><b>Suite:</b> {user.address.suite}</p>
          <p><b>City:</b> {user.address.city}</p>
          <p><b>Zipcode:</b> {user.address.zipcode}</p>

          <p>
            <b>Location:</b> Lat: {user.address.geo.lat}, Lng:{" "}
            {user.address.geo.lng}
          </p>

          <h4>Company</h4>
          <p><b>Name:</b> {user.company.name}</p>
          <p><b>Catch Phrase:</b> {user.company.catchPhrase}</p>
          <p><b>Business:</b> {user.company.bs}</p>
        </div>
      ))}
    </div>
  </div>
);

};

export default User;
