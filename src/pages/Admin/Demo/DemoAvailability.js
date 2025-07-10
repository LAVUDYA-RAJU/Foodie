import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Spinner, Button } from 'react-bootstrap';
import '././DemoAvailability.css';

const DemoAvailability = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:3002/api/Demo08');
                setData(response.data);
            } catch (err) {
                console.error('Error fetching data:', err.response ? err.response.data : err.message);
                setError('Error loading data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleDelete = async (id) => {
        console.log('Deleting item with id:', id); 
        if (!id) {
            console.error('No id provided for delete request');
            return;
        }

        try {
            await axios.delete(`http://localhost:3002/api/Demo08/${id}`);
            setData(data.filter(item => item.ID !== id));
        } catch (err) {
            console.error('Error deleting item:', err.response ? err.response.data : err.message);
            setError('Error deleting item. Please try again later.');
        }
    };

    if (loading) return <Spinner animation="border" />;
    if (error) return <div>{error}</div>;

    return (
        <Container className="mt-4">
            <Row>
                {data.map((item) => (
                    <Col md={4} key={item.ID} className="mb-4">
                        <div className="cardD">
                            {/* Uncomment if you want to display the image */}
                            {/* <div style={{ width: '100%' }}>
                                {item.Image && (
                                    <img
                                        src={`http://localhost:3002${item.Image}`}
                                        className="card-img-top"
                                        alt="Card"
                                    />
                                )}
                            </div> */}
                            <div style={{ width: '100%', textAlign: 'left' }}>
                                <p className="card-textD"><strong>Course:</strong> {item.Course}</p>
                                <p className="card-textD"><strong>Topic:</strong> {item.Topic}</p>
                            </div>
                            <div className="embed-responsive embed-responsive-16by9" style={{ width: '100%' }}>
                                {item.Video ? (
                                    <video className="embed-responsive-item" controls>
                                        <source src={`http://localhost:3002${item.Video}`} type="video/mp4" />
                                        Your browser does not support the video tag.
                                    </video>
                                ) : (
                                    <p>Video not available</p>
                                )}
                            </div><br />
                            <Button variant="danger" onClick={() => handleDelete(item.ID)}>Delete</Button>
                        </div>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default DemoAvailability;
