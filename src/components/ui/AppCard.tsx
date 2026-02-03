import { Box, type BoxProps } from "@chakra-ui/react"

export function AppCard(props: BoxProps) {
  return (
    <Box
      position="relative"
      bg="bg.surface"
      borderRadius="lg"
      p={5}
      overflow="hidden"
      transition="all 0.2s ease"
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        padding: "1px",
        borderRadius: "inherit",
        background:
          "linear-gradient(120deg, rgba(38, 98, 93, 0.35), rgba(41, 42, 103, 0.25), rgba(128, 38, 83, 0.25))",
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        zIndex: 0,
        pointerEvents: "none",
      }}
      _after={{
        content: '""',
        position: "absolute",
        inset: "-45%",
        background:
          "radial-gradient(circle at 30% 20%, rgba(36, 118, 107, 0.18), transparent 65%)",
        filter: "blur(20px)",
        opacity: 0.65,
        zIndex: 0,
        pointerEvents: "none",
      }}
      _hover={{
        transform: "translateY(-2px)",
      }}
      css={{ "& > *": { position: "relative", zIndex: 1 } }}
      {...props}
    />
  )
}
