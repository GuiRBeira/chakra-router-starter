import { Button, type ButtonProps } from "@chakra-ui/react"

export function SecondaryButton(props: ButtonProps) {
  return (
    <Button
      position="relative"
      borderRadius="md"
      bg="bg.surface"
      color="fg.default"
      px={5}
      overflow="hidden"
      transition="all 0.18s ease"
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        padding: "1px",
        borderRadius: "inherit",
        background:
          "linear-gradient(90deg, rgba(38, 98, 93, 0.65), rgba(41, 42, 103, 0.55), rgba(128, 38, 83, 0.55))",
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
        inset: "-35%",
        background:
          "radial-gradient(circle at 40% 30%, rgba(36, 118, 107, 0.22), transparent 62%)",
        filter: "blur(14px)",
        opacity: 0.55,
        zIndex: 0,
        pointerEvents: "none",
      }}
      _hover={{
        transform: "translateY(-1px)",
        // bem mais sutil que o primary
        boxShadow: "0 0 18px rgba(36, 118, 107, 0.12)",
      }}
      _active={{
        transform: "translateY(0px)",
      }}
      css={{ "& > *": { position: "relative", zIndex: 1 } }}
      {...props}
    />
  )
}
