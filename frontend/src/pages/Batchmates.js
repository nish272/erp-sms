const Batchmates = () => {
  const batchmates = [
    { name: 'Harsh Balwani', rollNo: '21BCE10001' },
    { name: 'Deepak Tiwari', rollNo: '21BCE10002' }
  ];
  return (
    <div className="card">
      <h3>Your Batchmates - SRGI Lucknow</h3>
      {batchmates.map(b => (
        <div key={b.rollNo} style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
          <strong>{b.name}</strong> - {b.rollNo}
          <button className="btn-orange" style={{ float: 'right', fontSize: '0.8rem' }}>View Profile</button>
        </div>
      ))}
    </div>
  );
};
