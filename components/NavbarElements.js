import styled from 'styled-components';

//navbar container
export const Nav = styled.nav`
  background: #00d8ff;
  height: 90px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
    box-shadow: 0 4px 8px rgba(0,0,0,0.3);
`;
//container for menu items
export const NavMenu = styled.div`
  display: flex;
  gap: 20px;
`;
//link styling
export const NavLink = styled.div`
  color: #000;
  font-weight: bold;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #4f5658; {/* lighter gray on hover */}
  }
`;
