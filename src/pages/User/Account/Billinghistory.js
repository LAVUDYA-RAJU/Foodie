import React from 'react';
import { Table } from 'react-bootstrap';

const PaymentHistory = () => {
  const payments = [
    {
      paymentNumber: '#1234567810',
      dateTime: '3 March 2023, 13:45 PM',
      amount: '$50,036',
      status: 'Completed',
    },
    {
      paymentNumber: '#1234567811',
      dateTime: '4 March 2023, 09:15 AM',
      amount: '$25,600',
      status: 'Pending',
    },
  ];

  return (
    <div className="container mt-5">
      <h5 style={{fontWeight:"bold"}}>Billing History</h5>
      <Table hover>
        <thead className="bg-light">
          <tr>
            <th>Payment Number</th>
            <th>Date & Time</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment, index) => (
            <tr key={index}>
              <td>
                <div className="d-flex align-items-center">
                  <div className="me-2">
                    <i className="bi bi-graph-up-arrow text-danger"></i>
                  </div>
                  {payment.paymentNumber}
                </div>
              </td>
              <td>{payment.dateTime}</td>
              <td>{payment.amount}</td>
              <td>
                <span className={`badge ${payment.status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
                  {payment.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default PaymentHistory;
