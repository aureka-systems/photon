<script lang="ts">
  import { brand } from '#lib/branding.ts';
  import { ExternalRoute } from '#lib/route.ts';
  import { type ServerAboutResponseDto } from '@immich/sdk';
  import { Heading, Icon, Link, Modal, ModalBody, Stack, Text } from '@immich/ui';
  import { mdiBugOutline, mdiFaceAgent, mdiGit, mdiGithub, mdiInformationOutline } from '@mdi/js';
  import { t } from 'svelte-i18n';

  type Props = {
    onClose: () => void;
    info: ServerAboutResponseDto;
  };

  const { onClose, info }: Props = $props();
  const isThirdParty = $derived(
    info.thirdPartyBugFeatureUrl ||
      info.thirdPartySourceUrl ||
      info.thirdPartyDocumentationUrl ||
      info.thirdPartySupportUrl,
  );
</script>

{#snippet link(url: string | undefined, icon: string, text: string)}
  {#if url}
    <div class="flex gap-2">
      <Icon {icon} size="1.5em" />
      <Link href={url} class="text-sm text-primary">{text}</Link>
    </div>
  {/if}
{/snippet}

<Modal title={$t('support_and_feedback')} {onClose} size="small">
  <ModalBody>
    {#if isThirdParty}
      <Heading size="tiny">{$t('third_party_resources')}</Heading>
      <Text>{$t('support_third_party_description')}</Text>
      <Stack class="my-5">
        {@render link(info.thirdPartyDocumentationUrl, mdiInformationOutline, $t('documentation'))}
        {@render link(info.thirdPartySourceUrl, mdiGit, $t('source'))}
        {@render link(info.thirdPartySupportUrl, mdiFaceAgent, $t('support'))}
        {@render link(info.thirdPartyBugFeatureUrl, mdiBugOutline, $t('bugs_and_feature_requests'))}
      </Stack>
    {/if}

    <Heading size="tiny">{brand.name}</Heading>
    <Text>
      {$t('brand_license_notice', { values: { name: brand.name } })}
      <Link href={brand.upstreamUrl}>{brand.upstreamName}</Link>
    </Text>

    <Stack class="mt-5">
      {@render link(ExternalRoute.docs(), mdiInformationOutline, $t('documentation'))}
      {@render link(brand.sourceUrl, mdiGithub, $t('source'))}
      {@render link(brand.issuesUrl, mdiBugOutline, $t('bugs_and_feature_requests'))}
    </Stack>
  </ModalBody>
</Modal>
