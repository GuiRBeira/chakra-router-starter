import { Box, Text, VStack, type BoxProps } from "@chakra-ui/react"
import type { ReactNode } from "react"

type FormFieldProps = BoxProps & {
  label: string
  children: ReactNode
  helperText?: string
  errorText?: string
  required?: boolean
}

export function FormField({
  label,
  children,
  helperText,
  errorText,
  required,
  ...props
}: FormFieldProps) {
  return (
    <Box w="full" {...props}>
      <VStack align="stretch" gap={1.5}>
        <Text fontWeight="medium">
          {label}{" "}
          {required ? (
            <Text as="span" color="fg.subtle">
              *
            </Text>
          ) : null}
        </Text>

        {children}

        {errorText ? (
          <Text fontSize="sm" color="red.400">
            {errorText}
          </Text>
        ) : helperText ? (
          <Text fontSize="sm" color="fg.subtle">
            {helperText}
          </Text>
        ) : null}
      </VStack>
    </Box>
  )
}
