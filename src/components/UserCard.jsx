import React from "react";

const UserCard = ({user}) => {
    const {firstName, lastName, about, photoUrl} = user.data[0];
  return (
    <div className="card bg-base-300 w-96 shadow-sm my-5 flex justify-start mx-5">
      <figure>
        <img
          src={photoUrl}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName} {lastName}</h2>
        <p>
            {about}
        </p>
        <div className="card-actions justify-start my-2">
          <button className="btn btn-primary">Ignore</button>
          <button className="btn btn-secondary">Intrested</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
