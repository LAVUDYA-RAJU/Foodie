import React, { useState } from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';

 import urbanpro1 from '../Assets/urbanpro1.jpg';

const Bar = () => {
    const [visibleSection, setVisibleSection] = useState('none');

    const handlePlaceOrderClick = () => {
        setVisibleSection('place-order');
    };

    const handlePricesAndServicesClick = () => {
        setVisibleSection('prices-and-services');
    };

    const handleMenuClick = () => {
        setVisibleSection('menu');
    };

    return (
        <div>
            <Navbar expand="lg" className="bg-body-white" style={{backgroundColor:"#CCEAF4"}}>
                <Container fluid >
                    <Navbar.Brand href="#home" className="d-flex align-items-center">
                        <img src={urbanpro1} alt="logo" style={{ width: '150px', borderRadius: '10px', marginRight: '10px' }}  />
                        {/* <h3 style={{ margin: 0 }}>Ekalavya</h3> */}
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    );
};

export default Bar;
