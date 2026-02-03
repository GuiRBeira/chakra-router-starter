import { HStack, Text, VStack } from "@chakra-ui/react"
import { Inbox, Sparkles } from "lucide-react"
import { PageShell } from "@/components/ui/PageShell"
import { AppCard } from "@/components/ui/AppCard"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { EmptyState } from "@/components/ui/EmptyState"

export function Home() {
  return (
    <PageShell
      title="Dashboard"
      description="Overview of your application state and quick actions."
      action={<PrimaryButton>New item</PrimaryButton>}
    >
      <HStack gap={6} align="stretch" flexWrap="wrap">
        <AppCard flex="1" minW="280px">
          <VStack align="start" gap={2}>
            <HStack gap={2}>
              <Sparkles size={16} />
              <Text fontWeight="medium">Quick start</Text>
            </HStack>
            <Text color="fg.subtle">
              Create your first item and explore the features of the app.
            </Text>
            <HStack pt={2}>
              <PrimaryButton size="sm">Create</PrimaryButton>
              <SecondaryButton size="sm">Docs</SecondaryButton>
            </HStack>
          </VStack>
        </AppCard>

        <AppCard flex="1" minW="280px">
          <VStack align="start" gap={2}>
            <Text fontWeight="medium">Environment</Text>
            <Text color="fg.subtle">
              Your app is running locally with development settings enabled.
            </Text>
            <SecondaryButton size="sm">View settings</SecondaryButton>
          </VStack>
        </AppCard>
      </HStack>

      <AppCard>
        <EmptyState
          icon={<Inbox size={22} />}
          title="No items yet"
          description="Items you create will appear here. Get started by creating your first one."
          action={
            <HStack justify="center" gap={3}>
              <PrimaryButton>Create item</PrimaryButton>
              <SecondaryButton>Learn more</SecondaryButton>
            </HStack>
          }
        />
      </AppCard>
    </PageShell>
  )
}
