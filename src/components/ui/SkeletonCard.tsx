import { Box, Skeleton, SkeletonText, type BoxProps } from "@chakra-ui/react"

export function SkeletonCard(props: BoxProps) {
  return (
    <Box
      bg="bg.surface"
      borderRadius="lg"
      p={5}
      borderWidth="1px"
      borderColor="border.subtle"
      {...props}
    >
      <Skeleton height="18px" width="50%" mb={4} />
      <SkeletonText noOfLines={3} gap={3} />
    </Box>
  )
}
