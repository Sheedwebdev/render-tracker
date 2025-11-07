import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

  function RenderTracker() {
    const [count, setCount] = useState(0);
    const renderCount = useRef(0);
    
    useEffect(() => {
      renderCount.current += 1;
      console.log(`The render count is ${renderCount.current}.`);
    })

    return (
      <Wrapper>
        <Button onClick={() => setCount(count + 1)}>{count}</Button>
      </Wrapper>
    );
  }

  const Wrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
  `;

  const Button = styled.button`
    background-color: hsl(45deg 100% 50%);
    font-size: 1.25rem;
    font-weight: 700;
    
    &:hover {
      background-color: hsl(45deg 100% 60%);
    }
  `;

export default RenderTracker;