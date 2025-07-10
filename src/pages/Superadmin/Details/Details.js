// import React, { useState, useEffect } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { Button } from '@mui/material';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import axios from 'axios';

// function Details() {
//   const [cardData, setCardData] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [newCard, setNewCard] = useState({
//     id: '',
//     Title: '',
//     Description: '',
//     Image: null,
//   });

//   // Fetch the existing cards when the component loads
//   useEffect(() => {
//     fetchCards();
//   }, []);

//   const fetchCards = async () => {
//     try {
//       const response = await axios.get('http://localhost:3002/api/details');
//       setCardData(response.data);
//     } catch (error) {
//       console.error('Error fetching cards:', error);
//     }
//   };

//   const toggleForm = () => setShowForm(!showForm);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewCard({ ...newCard, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setNewCard({ ...newCard, Image: file });
//     }
//   };

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append('Title', newCard.Title);
//     formData.append('Description', newCard.Description);

//     if (newCard.Image && typeof newCard.Image !== 'string') {
//       formData.append('Image', newCard.Image);
//     }

//     try {
//       if (editMode) {
//         await updateCard(newCard.id, formData);
//       } else {
//         await addCard(formData);
//       }
//       resetForm();
//       toggleForm();
//     } catch (error) {
//       console.error('Error adding/updating card:', error);
//     }
//   };

//   const addCard = async (formData) => {
//     try {
//       const response = await axios.post('http://localhost:3002/api/details', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });
//       setCardData([...cardData, response.data]);
//     } catch (error) {
//       console.error('Error adding card:', error);
//     }
//   };

//   const updateCard = async (id, formData) => {
//     try {
//       const response = await axios.put(`http://localhost:3002/api/details/${id}`, formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });

//       const updatedCards = cardData.map((card) =>
//         card.id === id
//           ? { ...response.data, Image: response.data.Image || card.Image } // Preserve old image if not updated
//           : card
//       );
//       setCardData(updatedCards);
//     } catch (error) {
//       console.error('Error updating card:', error);
//     }
//   };

//   const handleEdit = (card) => {
//     setNewCard({
//       id: card.id,
//       Title: card.Title,
//       Description: card.Description,
//       Image: card.Image, // Use the current image value
//     });
//     setEditMode(true);
//     toggleForm();
//   };

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:3002/api/details/${id}`);
//       const updatedCards = cardData.filter((card) => card.id !== id);
//       setCardData(updatedCards);
//     } catch (error) {
//       console.error('Error deleting card:', error);
//     }
//   };

//   const resetForm = () => {
//     setNewCard({ id: '', Title: '', Description: '', Image: null });
//     setEditMode(false);
//   };

//   return (
//     <>
//       <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//         <button className="btn btn-primary me-2" onClick={() => { resetForm(); toggleForm(); }}>Add+</button>
//       </div>
//       <div style={{ marginTop: "2%", display: 'flex', gap: '80px', flexWrap: 'wrap' }} className='Image-Student2'>
//   {cardData.map((card) => (
//     <div 
//       className="card mb-6" 
//       key={card.id}
//       style={{
//         width: '500px', 
//         height: '400px', 
//         borderRadius: '10px', 
//         boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', 
//         overflow: 'hidden',
//         backgroundColor: '#f9f9f9',
//         transition: 'transform 0.3s ease-in-out',
//         padding: '10px',
//         cursor: 'pointer'
//       }}
//       onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
//       onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
//     >
//       <div className="row g-0">
//         <div className="col-md-4">
//           <img
//             src={`http://localhost:3002${card.Image}`}
//             alt={card.Title}
//             style={{ 
//               width: '150px', 
//               height: '150px', 
//               objectFit: 'cover', 
//               borderRadius: '10px' 
//             }}
//           />
//         </div>
//         <div className="col-md-8">
//           <div className="card-body" style={{ padding: '10px' }}>
//             <h5 className="card-title" style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>{card.Title}</h5>
//             <p className="card-text" style={{ color: '#555' }}>{card.Description}</p>
//             <button 
//               className="btn btn-primary me-2" 
//               onClick={() => handleEdit(card)}
//               style={{ marginRight: '10px', borderRadius: '5px' }}
//             >
//               Edit
//             </button>
//             <button 
//               className="btn btn-danger" 
//               onClick={() => handleDelete(card.id)}
//               style={{ borderRadius: '5px' }}
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   ))}
// </div>



//       {showForm && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           background: 'rgba(0, 0, 0, 0.7)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             background: '#fff',
//             padding: '20px',
//             borderRadius: '8px',
//             width: '400px',
//             position: 'relative'
//           }}>
//             <button
//               style={{ position: 'absolute', top: '10px', right: '10px', border: 'none', background: 'none' }}
//               onClick={toggleForm}
//             >
//               Close
//             </button>
//             <h3>{editMode ? 'Edit Card' : 'Add New Card'}</h3>
//             <form onSubmit={handleFormSubmit}>
//               <div className="mb-3">
//                 <label htmlFor="Title" className="form-label">Title</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   id="Title"
//                   name="Title"
//                   value={newCard.Title}
//                   onChange={handleInputChange}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="Description" className="form-label">Description</label>
//                 <textarea
//                   className="form-control"
//                   id="Description"
//                   name="Description"
//                   value={newCard.Description}
//                   onChange={handleInputChange}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="Image" className="form-label">Upload Image</label>
//                 <input
//                   type="file"
//                   className="form-control"
//                   id="Image"
//                   onChange={handleFileChange}
//                 />
//               </div>
//               <Button
//                 type="submit"
//                 variant="contained"
//                 startIcon={<CloudUploadIcon />}
//               >
//                 {editMode ? 'Update Card' : 'Add Card'}
//               </Button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default Details;


// import React, { useState, useEffect } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { Button } from '@mui/material';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import axios from 'axios';

// function Details() {
//   const [cardData, setCardData] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [newCard, setNewCard] = useState({
//     id: '',
//     Title: '',
//     Description: '',
//     Image: null,
//   });

//   // Fetch the existing cards when the component loads
//   useEffect(() => {
//     fetchCards();
//   }, []);

//   const fetchCards = async () => {
//     try {
//       const response = await axios.get('http://localhost:3002/api/details');
//       setCardData(response.data);
//     } catch (error) {
//       console.error('Error fetching cards:', error);
//     }
//   };

//   const toggleForm = () => setShowForm(!showForm);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewCard({ ...newCard, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setNewCard({ ...newCard, Image: file });
//     }
//   };

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append('Title', newCard.Title);
//     formData.append('Description', newCard.Description);

//     if (newCard.Image && typeof newCard.Image !== 'string') {
//       formData.append('Image', newCard.Image);
//     }

//     try {
//       if (editMode) {
//         await updateCard(newCard.id, formData);
//       } else {
//         await addCard(formData);
//       }
//       resetForm();
//       toggleForm();
//     } catch (error) {
//       console.error('Error adding/updating card:', error);
//     }
//   };

//   const addCard = async (formData) => {
//     try {
//       const response = await axios.post('http://localhost:3002/api/details', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });
//       setCardData([...cardData, response.data]); // Add the new card to the list
//     } catch (error) {
//       console.error('Error adding card:', error);
//     }
//   };

//   const updateCard = async (id, formData) => {
//     try {
//       const response = await axios.put(`http://localhost:3002/api/details/${id}`, formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });

//       const updatedCards = cardData.map((card) =>
//         card.id === id
//           ? { ...response.data, Image: response.data.Image || card.Image } // Preserve old image if not updated
//           : card
//       );
//       setCardData(updatedCards);
//     } catch (error) {
//       console.error('Error updating card:', error);
//     }
//   };

//   const handleEdit = (card) => {
//     setNewCard({
//       id: card.id,
//       Title: card.Title,
//       Description: card.Description,
//       Image: card.Image, // Use the current image value
//     });
//     setEditMode(true);
//     toggleForm();
//   };

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:3002/api/details/${id}`);
//       const updatedCards = cardData.filter((card) => card.id !== id);
//       setCardData(updatedCards);
//     } catch (error) {
//       console.error('Error deleting card:', error);
//     }
//   };

//   const resetForm = () => {
//     setNewCard({ id: '', Title: '', Description: '', Image: null });
//     setEditMode(false);
//   };

//   return (
//     <>
//       <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//         <button className="btn btn-primary me-2" onClick={() => { resetForm(); toggleForm(); }}>Add+</button>
//       </div>
//       <div style={{ marginTop: "2%", display: 'flex', gap: '80px', flexWrap: 'wrap' }} className='Image-Student2'>
//         {cardData.map((card) => (
//           <div 
//             className="card mb-6" 
//             key={card.id}
//             style={{
//               width: '500px', 
//               height: '400px', 
//               borderRadius: '10px', 
//               boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', 
//               overflow: 'hidden',
//               backgroundColor: '#f9f9f9',
//               transition: 'transform 0.3s ease-in-out',
//               padding: '10px',
//               cursor: 'pointer'
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
//             onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
//           >
//             <div className="row g-0">
//               <div className="col-md-4">
//                 <img
//                   src={`http://localhost:3002${card.Image}`}
//                   alt={card.Title}
//                   style={{ 
//                     width: '150px', 
//                     height: '150px', 
//                     objectFit: 'cover', 
//                     borderRadius: '10px' 
//                   }}
//                 />
//               </div>
//               <div className="col-md-8">
//                 <div className="card-body" style={{ padding: '10px' }}>
//                   <h5 className="card-title" style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>{card.Title}</h5>
//                   <p className="card-text" style={{ color: '#555' }}>{card.Description}</p>
//                   <button 
//                     className="btn btn-primary me-2" 
//                     onClick={() => handleEdit(card)}
//                     style={{ marginRight: '10px', borderRadius: '5px' }}
//                   >
//                     Edit
//                   </button>
//                   <button 
//                     className="btn btn-danger" 
//                     onClick={() => handleDelete(card.id)}
//                     style={{ borderRadius: '5px' }}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {showForm && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           background: 'rgba(0, 0, 0, 0.7)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             background: '#fff',
//             padding: '20px',
//             borderRadius: '8px',
//             width: '400px',
//             position: 'relative'
//           }}>
//             <button
//               style={{ position: 'absolute', top: '10px', right: '10px', border: 'none', background: 'none' }}
//               onClick={toggleForm}
//             >
//               Close
//             </button>
//             <h3>{editMode ? 'Edit Card' : 'Add New Card'}</h3>
//             <form onSubmit={handleFormSubmit}>
//               <div className="mb-3">
//                 <label htmlFor="Title" className="form-label">Title</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   id="Title"
//                   name="Title"
//                   value={newCard.Title}
//                   onChange={handleInputChange}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="Description" className="form-label">Description</label>
//                 <textarea
//                   className="form-control"
//                   id="Description"
//                   name="Description"
//                   value={newCard.Description}
//                   onChange={handleInputChange}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="Image" className="form-label">Upload Image</label>
//                 <input
//                   type="file"
//                   className="form-control"
//                   id="Image"
//                   onChange={handleFileChange}
//                 />
//               </div>
//               <Button
//                 type="submit"
//                 variant="contained"
//                 startIcon={<CloudUploadIcon />}
//               >
//                 {editMode ? 'Update Card' : 'Add Card'}
//               </Button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default Details;



import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import axios from 'axios';
 
function Details() {
  const [cardData, setCardData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [newCard, setNewCard] = useState({
    id: '',
    Title: '',
    Description: '',
    Image: null,
  });
 
  // Fetch the existing cards when the component loads
  useEffect(() => {
    fetchCards();
  }, []);
 
  const fetchCards = async () => {
    try {
      const response = await axios.get('http://localhost:3002/api/details');
      setCardData(response.data);
    } catch (error) {
      console.error('Error fetching cards:', error);
    }
  };
 
  const toggleForm = () => setShowForm(!showForm);
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCard({ ...newCard, [name]: value });
  };
 
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewCard({ ...newCard, Image: file });
    }
  };
 
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('Title', newCard.Title);
    formData.append('Description', newCard.Description);
 
    if (newCard.Image && typeof newCard.Image !== 'string') {
      formData.append('Image', newCard.Image);
    }
 
    try {
      if (editMode) {
        await updateCard(newCard.id, formData);
      } else {
        await addCard(formData);
      }
      resetForm();
      toggleForm();
    } catch (error) {
      console.error('Error adding/updating card:', error);
    }
  };
 
  const addCard = async (formData) => {
    try {
      const response = await axios.post('http://localhost:3002/api/details', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setCardData([...cardData, response.data]);
    } catch (error) {
      console.error('Error adding card:', error);
    }
  };
 
  const updateCard = async (id, formData) => {
    try {
      const response = await axios.put(`http://localhost:3002/api/details/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
 
      const updatedCards = cardData.map((card) =>
        card.id === id
          ? { ...response.data, Image: response.data.Image || card.Image } // Preserve old image if not updated
          : card
      );
      setCardData(updatedCards);
    } catch (error) {
      console.error('Error updating card:', error);
    }
  };
 
  const handleEdit = (card) => {
    setNewCard({
      id: card.id,
      Title: card.Title,
      Description: card.Description,
      Image: card.Image, // Use the current image value
    });
    setEditMode(true);
    toggleForm();
  };
 
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3002/api/details/${id}`);
      const updatedCards = cardData.filter((card) => card.id !== id);
      setCardData(updatedCards);
    } catch (error) {
      console.error('Error deleting card:', error);
    }
  };
 
  const resetForm = () => {
    setNewCard({ id: '', Title: '', Description: '', Image: null });
    setEditMode(false);
  };
 
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn btn-primary me-2" onClick={() => { resetForm(); toggleForm(); }}>Add+</button>
      </div>
 
      <div style={{ marginTop: "2%" }} className='Image-Student2'>
        {cardData.map((card) => (
          <div className="card mb-3" key={card.id}>
            <div className="row g-0">
              <div className="col-md-4">
                <img
                  src={`http://localhost:3002${card.Image}`}
                  alt={card.Title}
                  style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-md-8">
                <div className="card-body">
                  <h5 className="card-title">{card.Title}</h5>
                  <p className="card-text">{card.Description}</p>
                  <button className="btn btn-primary me-2" onClick={() => handleEdit(card)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDelete(card.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
 
      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            padding: '20px',
            borderRadius: '8px',
            width: '400px',
            position: 'relative'
          }}>
            <button
              style={{ position: 'absolute', top: '10px', right: '10px', border: 'none', background: 'none' }}
              onClick={toggleForm}
            >
              Close
            </button>
            <h3>{editMode ? 'Edit Card' : 'Add New Card'}</h3>
            <form onSubmit={handleFormSubmit}>
              <div className="mb-3">
                <label htmlFor="Title" className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  id="Title"
                  name="Title"
                  value={newCard.Title}
                  onChange={handleInputChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="Description" className="form-label">Description</label>
                <textarea
                  className="form-control"
                  id="Description"
                  name="Description"
                  value={newCard.Description}
                  onChange={handleInputChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="Image" className="form-label">Upload Image</label>
                <input
                  type="file"
                  className="form-control"
                  id="Image"
                  onChange={handleFileChange}
                />
              </div>
              <Button
                type="submit"
                variant="contained"
                startIcon={<CloudUploadIcon />}
              >
                {editMode ? 'Update Card' : 'Add Card'}
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
 
export default Details;
 
 