import {
  Box,
  Button,
  Collapsible,
  Container,
  HStack,
  Heading,
  IconButton,
  Spacer,
  VStack,
} from "@chakra-ui/react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { useColorMode } from "./color-mode"
import { Sun, Moon } from "lucide-react"

type NavItem = { label: string; to: string }

const NAV: NavItem[] = [
  { label: "Home", to: "/" },
]

function NavLink({ to, label, onClick }: NavItem & { onClick?: () => void }) {
  const { pathname } = useLocation()
  const active = pathname === to

  return (
    <Button
      onClick={onClick}
      variant="ghost"
      justifyContent="start"
      px={3}
      fontWeight={active ? "semibold" : "medium"}
      bg={active ? "bg.subtle" : "transparent"}
      _hover={{ bg: "bg.subtle" }}
    >
      <><Link to={to}>{label}</Link></>
    </Button>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <Box borderBottomWidth="1px">
      <Container maxW="6xl" py={3}>
        <HStack>
          {/* Logo / Brand */}
          <Heading
            size="md"
            _hover={{ textDecoration: "none" }}
          >
            <Link to="/">Starter</Link>
          </Heading>

          <Spacer />

          {/* Desktop nav links */}
          <HStack display={{ base: "none", md: "flex" }} gap={1}>
            {NAV.map((item) => (
              <NavLink key={item.to} {...item} />
            ))}
          </HStack>

          {/* Theme toggle */}
          <IconButton
            aria-label="Toggle color mode"
            variant="ghost"
            onClick={toggleColorMode}
          >
            {colorMode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </IconButton>

          {/* Mobile menu toggle button */}
          <IconButton
            aria-label="Toggle navigation"
            variant="ghost"
            display={{ base: "inline-flex", md: "none" }}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </IconButton>
        </HStack>

        {/* Mobile nav (Collapsible) */}
        <Collapsible.Root open={open} onOpenChange={(details) => setOpen(details.open)}>
          <Collapsible.Content pt={3} display={{ md: "none" }}>
            <VStack align="stretch" gap={1}>
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  {...item}
                  onClick={() => setOpen(false)}
                />
              ))}
            </VStack>
          </Collapsible.Content>
        </Collapsible.Root>
      </Container>
    </Box>
  )
}
