
import { clients } from "../data/mockData";
import { Users, Plus } from "lucide-react";

function Clients() {
  return (
    <div className="page-content">
      <div className="section-heading">
        <div>
          <h2>Your Clients</h2>
          <p>Manage all your social media clients.</p>
        </div>

        <button className="create-button">
          <Plus size={17} />
          Add Client
        </button>
      </div>

      <div className="clients-grid">
        {clients.map((client) => (
          <div className="client-card" key={client.id}>
            <div className="client-avatar">
              <Users size={23} />
            </div>

            <h3>{client.name}</h3>
            <p>{client.category}</p>
            <span className="client-label">Active Client</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Clients;
