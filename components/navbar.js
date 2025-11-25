'use client'

import Image from 'next/image'
import Link from 'next/link'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import NavbarBrand from 'react-bootstrap/NavbarBrand'
import NavbarCollapse from 'react-bootstrap/NavbarCollapse'
import NavbarToggle from 'react-bootstrap/NavbarToggle'
import logoSrc from '@/public/logo.svg'
import { signOut } from 'next-auth/react'

export default function NavBar () {
  return (
    <Navbar expand='lg' className='bg-body-tertiary'>
      <Container fluid>
        <NavbarBrand href='/dashboard' as={Link}>
          <Image
            alt='Adgrabber Portal'
            src={logoSrc}
            width='30'
            height='30'
            className='d-inline-block align-top me-2'
          />
          Adgrabber Portal
        </NavbarBrand>
        <NavbarToggle aria-controls='navbar-nav' />
        <NavbarCollapse id='navbar-nav'>
          <Nav className='me-auto'>
            <Nav.Item>
              <Nav.Link href='https://adgrabber.io/materialspecifikation/' rel='noopener noreferrer' target='_blank'>
                Materialspecifikationer
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href='https://adgrabber.io/kontakta-oss' rel='noopener noreferrer' target='_blank'>
                Kontakta oss
              </Nav.Link>
            </Nav.Item>
          </Nav>
          <Nav>
            <Nav.Item>
              <Nav.Link onClick={() => signOut()} as='button'>
                Logga ut
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </NavbarCollapse>
      </Container>
    </Navbar>
  )
}
