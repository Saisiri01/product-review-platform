
import React from 'react';
import ChildComponent from './ChildComponent'; 

const ParentComponent = () => {
  
  const dataToPass = "Hello from the Parent!";
  const counterValue = 42;

  return (
    <div style={{ padding: '20px', border: '2px solid green' }}>
      <h1>Parent Component</h1>
      <p>This component is holding the data: "{dataToPass}"</p>

      {/* 2. Render the ChildComponent and pass the data as 'props' */}
      {/* The attribute names (message, count) become the prop keys */}
      <ChildComponent
        message={dataToPass}
        count={counterValue}
      />
    </div>
  );
};

export default ParentComponent;