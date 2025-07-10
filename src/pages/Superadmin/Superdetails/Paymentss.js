import React from 'react';
import { Table, Container, Button } from 'react-bootstrap';
 
const PaymentHistory = ({ payments }) => {
  return (
    <Container>
      <h2>Payment History</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>S.no</th>
            <th>ID</th>
            <th>Student Name</th>
            <th>Course Name</th>
            <th>Payment Number</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment, index) => (
            <tr key={index}>
              <td>{payment.Sno}</td>
              <td>{payment.id}</td>
              <td>{payment.StudentName}</td>
              <td>{payment.CourseName}</td>
              <td>{payment.PaymentNumber}</td>
              <td>{payment.date}</td>
              <td>{payment.amount}</td>
              <td>
                <span
                  className={`badge ${
                    payment.status === 'Paid'
                      ? 'bg-success'
                      : payment.status === 'Pending'
                      ? 'bg-warning'
                     
                      : 'bg-secondary'
                  }`}
                  style={{ height: '25px', width: '100px' }}>
                  {payment.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};
 
const  Paymentss = () => {
  const payments = [
    { Sno: '01', id: '2', StudentName: 'Raj Lavudya', CourseName: 'B-Tech', PaymentNumber: '2', date: '2023-07-01', amount: '$100', status: 'Paid' },
    { Sno: '02', id: '3', StudentName: 'John Doe', CourseName: 'M-Tech', PaymentNumber: '3', date: '2023-07-02', amount: '$200', status: 'Pending' },
    { Sno: '03', id: '4', StudentName: 'Jane Doe', CourseName: 'PhD', PaymentNumber: '4', date: '2023-07-03', amount: '$300', status: 'Paid' },
  ];
 
  return (
    <div>
      <PaymentHistory payments={payments} />
    </div>
  );
};
 
export default Paymentss;
 
 
 