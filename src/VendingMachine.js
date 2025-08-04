import React from 'react';
import {Link} from 'react-router-dom';
import './VendingMachine.css'



function VendingMachine() {


    return (
        <div>
            <h1>Vending Machine</h1>
            <p> Please Select an Item for Purchase: </p>
            <img src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5colWB8tUvWVVPkJyBc-qzHkgrCxl4gN0PA&s"/>
            <ul>
                <li><Link to = "/sprite">sprite</Link></li>
                <li><Link to = "/twizzlers">twizzlers</Link></li>
                <li><Link to = "/skittles">skittles</Link></li>
                
            </ul>
        </div>
    )
} 


export default VendingMachine;