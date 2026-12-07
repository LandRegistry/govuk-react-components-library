// THIS FILE IS AUTO-GENERATED — do not edit manually.
// Source: node_modules/govuk-frontend/dist/govuk/components/character-count/fixtures.json
// Regenerate: npm run generate-stories

import React from "react";
import "./CharacterCount.scss";
import CharacterCount from "./CharacterCount";
import { Meta, StoryObj } from "@storybook/react";
import fixtures from "govuk-frontend/dist/govuk/components/character-count/fixtures.json";
import { extractShownFixtures } from "../../utils/ProcessExampleData";
import { ComponentFixture } from "../../dynamics";
import { ConfigureOverallCharacterCount } from "./CharacterCount.config";

let configured = false;
const meta: Meta<typeof CharacterCount> = {
  title: "GOVUK Design System/Character count",
  component: CharacterCount,
  decorators: [
    (Story, { parameters }) => {
      React.useEffect(() => {
        const isDocsMode = window.location.search.includes(
          "path=/docs/govuk-design-system-character-count--docs",
        );
        if (isDocsMode && !configured && parameters.initializeConfigurations) {
          void ConfigureOverallCharacterCount();
          configured = true;
        } else if (!isDocsMode) {
          void ConfigureOverallCharacterCount();
        }
      }, []);
      return <Story />;
    },
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof CharacterCount>;

// extractShownFixtures transforms raw govuk-frontend fixture data into
// React-compatible props (e.g. text → children, classes → className).
const examplesFromFixtures: Array<ComponentFixture> =
  extractShownFixtures(fixtures);

export const Default: Story = {
  name: "default",
  args: { ...examplesFromFixtures.find((f) => f.name === "default")?.options },
};

export const WithHint: Story = {
  name: "with hint",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with hint")?.options,
  },
};

export const WithHintAndError: Story = {
  name: "with hint and error",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with hint and error")
      ?.options,
  },
};

export const WithDefaultValue: Story = {
  name: "with default value",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with default value")
      ?.options,
  },
};

export const WithDefaultValueExceedingLimit: Story = {
  name: "with default value exceeding limit",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with default value exceeding limit",
    )?.options,
  },
};

export const WithCustomRows: Story = {
  name: "with custom rows",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with custom rows")?.options,
  },
};

export const WithLabelAsPageHeading: Story = {
  name: "with label as page heading",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with label as page heading")
      ?.options,
  },
};

export const WithMaxwords: Story = {
  name: "with maxwords",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with maxwords")?.options,
  },
};

export const WithCountTypeLength: Story = {
  name: "with count type 'length'",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with count type 'length'")
      ?.options,
  },
};

export const WithCountTypeCharacters: Story = {
  name: "with count type 'characters'",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with count type 'characters'",
    )?.options,
  },
};

export const WithCountTypeCharactersAndValue: Story = {
  name: "with count type 'characters' and value",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with count type 'characters' and value",
    )?.options,
  },
};

export const WithCountTypeCharactersAndErrorMessage: Story = {
  name: "with count type 'characters' and error message",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with count type 'characters' and error message",
    )?.options,
  },
};

export const WithCountTypeCharactersAndThreshold: Story = {
  name: "with count type 'characters' and threshold",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with count type 'characters' and threshold",
    )?.options,
  },
};

export const WithCountTypeWords: Story = {
  name: "with count type 'words'",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with count type 'words'")
      ?.options,
  },
};

export const WithCountTypeWordsAndValue: Story = {
  name: "with count type 'words' and value",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with count type 'words' and value",
    )?.options,
  },
};

export const WithCountTypeWordsAndErrorMessage: Story = {
  name: "with count type 'words' and error message",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with count type 'words' and error message",
    )?.options,
  },
};

export const WithCountTypeWordsAndThreshold: Story = {
  name: "with count type 'words' and threshold",
  args: {
    ...examplesFromFixtures.find(
      (f) => f.name === "with count type 'words' and threshold",
    )?.options,
  },
};

export const WithThreshold: Story = {
  name: "with threshold",
  args: {
    ...examplesFromFixtures.find((f) => f.name === "with threshold")?.options,
  },
};
