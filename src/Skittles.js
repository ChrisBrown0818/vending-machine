import React from 'react';
import { Link } from 'react-router-dom';



function Skittles() {


    return (
        <div>
            <h1>Skittles</h1>
            <img src = "https://static-www.adweek.com/wp-content/uploads/sites/8/2014/11/Skittles-gif.gif?w=500&h=345&crop=1"/>
            <p><Link to = "/">Go Back</Link></p>
        </div>
    )
} 


export default Skittles;