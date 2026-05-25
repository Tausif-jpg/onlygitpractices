import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import * as motion from "motion/react-client"
function App() {
  return (
    <Navbar expand="lg" className="bg-purple-400">
      <Container>
         <motion.div
           
            animate={{ rotate: 360 }}
            transition={{ duration: 1 }}
        >
        <Navbar.Brand href="#home">My portfoliyo</Navbar.Brand>
         </motion.div>
         
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className='justify-end'>
          <motion.div
           
            animate={{ rotate: 360 }}
            transition={{ duration: 1 }}
        >
          <Nav className="flex justify-end">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          </motion.div>
        </Navbar.Collapse>
       
      </Container>
    </Navbar>
  );
}

export default App;