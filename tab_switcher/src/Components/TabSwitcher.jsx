import React, { use, useState } from 'react'
import './TabSwitcher.css'

const tabs = [
    {id: "home", label: "Home", content: "Welcome to the Home tab!"},
    {id: "profile", label: "Profile", content: "This is your Profile."},
    {id: "settings", label: "Settings", content: "Adjust your Settings here."},
]

const TabSwitcher = () => {
  // TODO: Set up state to track the active tab
    const [active, setActive] = useState("home");

  return (
    <div className="tab-switcher">
      <h1>Tab Switcher</h1>

      {/* Tab buttons */}
      <div className="tab-buttons">
        {
            tabs.map((tab) => (
                <button
                data-testid={`tab-button-${tab.id}`}
                key={tab.id}
                className={active === tab.id ? 'active' : ""}
                onClick={() => setActive(tab.id)}
                >
                    {tab.label}
                </button>
            ))
        }

      </div>

      {/* Content */}
      <div className="tab-content" data-testid="tab-content">
        {
           tabs.find((tab) => tab.id === active).content
        }
      </div>
    </div>
  );
}

export default TabSwitcher