const FinanceCard = ({ title, amount, subtext, avatars }) => {
  return (
    <div className="finance-card">
      <p className="finance-label">{title}</p>
      <h3 className="finance-amount">{amount}</h3>
      {subtext && <p className="finance-subtext">{subtext}</p>}
      {avatars && (
        <div className="finance-avatars">
          {avatars.map((avatar, idx) => (
            <div key={idx} className="avatar">{avatar}</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FinanceCard;
