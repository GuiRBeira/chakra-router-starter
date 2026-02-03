import { Box, VStack, type BoxProps } from "@chakra-ui/react"
import type { ReactNode } from "react"
import { SectionHeader } from "@/components/ui/SectionHeader"

type PageShellProps = BoxProps & {
  title?: string
  description?: string
  action?: ReactNode
  children: ReactNode
}

export function PageShell({
  title,
  description,
  action,
  children,
  ...props
}: PageShellProps) {
  return (
    <Box w="full" {...props}>
      <VStack align="stretch" gap={8}>
        {title ? (
          <SectionHeader
            title={title}
            description={description}
            action={action}
          />
        ) : null}

        {children}
      </VStack>
    </Box>
  )
}
