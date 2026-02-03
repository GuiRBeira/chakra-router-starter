import { Box, Heading, HStack, Text, VStack, type BoxProps } from "@chakra-ui/react"
import type { ReactNode } from "react"

type SectionHeaderProps = BoxProps & {
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeader({ title, description, action, ...props }: SectionHeaderProps) {
  return (
    <Box w="full" {...props}>
      <HStack
        align="start"
        justify="space-between"
        gap={4}
        flexDir={{ base: "column", md: "row" }}
      >
        <VStack align="start" gap={1} maxW="70ch">
          <Heading size="md">{title}</Heading>
          {description ? <Text color="fg.subtle">{description}</Text> : null}
        </VStack>

        {action ? <Box>{action}</Box> : null}
      </HStack>
    </Box>
  )
}
