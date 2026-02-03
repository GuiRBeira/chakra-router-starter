import { Button, type ButtonProps } from "@chakra-ui/react"

export function PrimaryButton(props: ButtonProps) {
  return (
    <Button
      position="relative"
      borderRadius="md"
      bg="bg.surface"
      color="fg.default"
      px={5}
      overflow="hidden"
      boxShadow="0 0 18px rgba(0, 255, 221, 0.14)"
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        padding: "1px",
        borderRadius: "inherit",
        background:
          "linear-gradient(90deg, rgba(45,212,191,0.9), rgba(99,102,241,0.9), rgba(236,72,153,0.9))",
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        zIndex: 0,
      }}
      _after={{
        content: '""',
        position: "absolute",
        inset: "-30%",
        background:
          "radial-gradient(circle at 40% 30%, rgba(45,212,191,0.35), transparent 60%)",
        filter: "blur(18px)",
        opacity: 0.9,
        zIndex: 0,
        pointerEvents: "none",
      }}
      _hover={{
        transform: "translateY(-1px)",
        boxShadow: "0 0 28px rgba(45,212,191,0.22)",
      }}
      transition="all 0.2s ease"
      css={{ "& > *": { position: "relative", zIndex: 1 } }}
      {...props}
    />
  )
}
