import { Box, Center, chakra, Flex, Icon } from "@chakra-ui/react";
import { BsFacebook, BsGithub, BsInstagram } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";

export default function Navbar() {
  return (
    <Center as="footer" flexDirection="column" pb={4}>
      <Flex h="70px" my={3}>
        <Box fontSize="3rem" fontWeight={"bold"} color="#16CBFB">
          <chakra.a
            p="4"
            _hover={{
              textDecoration: "none",
              color: "orange.400",
            }}
            href="https://www.facebook.com/alloreves"
          >
            <Icon as={BsFacebook} />
          </chakra.a>
          <chakra.a
            p="4"
            _hover={{
              textDecoration: "none",
              color: "orange.400",
            }}
            href="https://www.instagram.com/reve.s_event/"
          >
            <Icon as={BsInstagram} />
          </chakra.a>
          <chakra.a
            p="4"
            _hover={{
              textDecoration: "none",
              color: "orange.400",
            }}
            href="mailto:allo@reve-s.net"
          >
            <Icon as={MdOutlineEmail} />
          </chakra.a>
          <chakra.a
            p="4"
            _hover={{
              textDecoration: "none",
              color: "orange.400",
            }}
            href="https://github.com/AlexisAnzieu/reves-website"
            target="_blank"
            rel="noopener"
            aria-label="Code source sur GitHub"
          >
            <Icon as={BsGithub} />
          </chakra.a>
        </Box>
      </Flex>
      <chakra.a
        href="https://www.h2t.club"
        target="_blank"
        rel="noopener"
        fontSize="sm"
        textDecoration="underline"
        _hover={{ color: "orange.400" }}
      >
        Initiative h2t.club
      </chakra.a>
    </Center>
  );
}
