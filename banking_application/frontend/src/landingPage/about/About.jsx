export default function About() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-12 text-center">
          <h1>About Banking Application</h1>
          <p className="lead mt-4">
            A comprehensive banking management system built with modern web technologies.
          </p>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-6">
          <h3>Features</h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">User Account Management</li>
            <li className="list-group-item">Secure Authentication</li>
            <li className="list-group-item">Multiple Account Types (Savings & Current)</li>
            <li className="list-group-item">Deposit, Withdrawal & Transfer Operations</li>
            <li className="list-group-item">Transaction History Tracking</li>
            <li className="list-group-item">Role-based Access Control</li>
          </ul>
        </div>

        <div className="col-md-6">
          <h3>Technology Stack</h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Frontend:</strong> React, Vite, React Router, Bootstrap
            </li>
            <li className="list-group-item">
              <strong>Backend:</strong> Node.js, Express, MySQL
            </li>
            <li className="list-group-item">
              <strong>Security:</strong> JWT Authentication, Bcrypt Password Hashing
            </li>
            <li className="list-group-item">
              <strong>Database:</strong> MySQL with ACID Transactions
            </li>
          </ul>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-12 text-center">
          <h3>About Team CLOVER</h3>
          <p className="mt-3">
            This project was developed as part of a learning initiative to enhance 
            knowledge in full-stack development and database management systems.
          </p>
          <p className="text-muted">© 2025 Team CLOVER. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
