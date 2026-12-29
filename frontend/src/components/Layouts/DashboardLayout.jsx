import Navbar from './Navbar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="page-container">
      <Navbar />
      <main
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '2.25rem 1.5rem 4rem',
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
