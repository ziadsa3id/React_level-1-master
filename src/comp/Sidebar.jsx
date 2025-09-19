import React from "react";

import "./cards.css";
function Sidebar({ category, setproductCategory }) {

  return (
    <>
      <section className="sidebar">
        <div>
          <button>Categories</button>
          <div className="list-group">
            {category.map((category) => (
              <button
                onClick={(eo) => {
                  setproductCategory(eo.target.value);
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Sidebar;
