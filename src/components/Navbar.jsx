import React from "react";

function Navbar({user}){

return(

<div className="navbar">

<h2>Expense Tracker</h2>

<p>Registered User: <b>{user}</b></p>

</div>

);

}

export default Navbar;