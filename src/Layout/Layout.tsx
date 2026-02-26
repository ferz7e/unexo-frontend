import { Outlet } from "react-router-dom";

import { Grid, Flex } from "@chakra-ui/react";
import { Toaster } from "../components/ui/toaster";

import { useAuth } from "../auth/stores/useAuth";

import { Navbar } from "./Navbar/Navbar";
import { NavbarAuthenticate } from "./Navbar/NavbarAuthenticate";
import { Footer } from "./Footer/Footer";

export const Layout = () => {
  const { user } = useAuth();

  return (
    <Grid templateRows=" auto 1fr auto" minH="100dvh" w="100%">
      {/* toaster general */}
      <Toaster />

      {/* header */}
      <Flex as="header" px="4" justify="center" position="sticky" top={0} left={0} zIndex={10} bg="bg.panel">
        {user ? <NavbarAuthenticate /> : <Navbar />}
      </Flex>

      {/* main */}
      <Flex as="main" px="4" py="8" bg="bg.muted" justify="center">
        <Outlet />
      </Flex>

      {/* footer */}
      <Flex as="footer" px="4" justify="center" bg="bg.panel">
        <Footer />
      </Flex>
    </Grid>
  );
};
