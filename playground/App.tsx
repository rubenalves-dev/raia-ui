import { For, Show, createMemo, createSignal } from "solid-js";
import {
  Avatar,
  AvatarShape,
  AVATAR_SIZES,
  Badge,
  BadgeVariant,
  Button,
  ButtonSize,
  ButtonVariant,
  Card,
  CardPadding,
  CardVariant,
  Checkbox,
  Combobox,
  DatePicker,
  Divider,
  FieldNode,
  FieldPath,
  Grid,
  ICONS,
  Icon,
  IconName,
  IconSize,
  Placement,
  Input,
  RadioGroup,
  RadioOption,
  SpaceToken,
  Spinner,
  SpinnerSize,
  SpinnerVariant,
  Stack,
  StackAlign,
  StackDirection,
  StackJustify,
  SwitchRadio,
  Textarea,
  createClickOutside,
  createDisclosure,
  createForm,
  createPosition,
  createTooltip,
  email,
  minLength,
  required,
  validate,
} from "raia-ui";
import { Tooltip } from "../src/components/primitives/tooltip/Tooltip";
import type { ComboboxOption } from "../src/components/forms/combobox/Combobox.types";
import "./App.css";

const BUTTON_VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
];

const BUTTON_SIZES: ButtonSize[] = ["sm", "md", "lg"];

const BADGE_VARIANTS: BadgeVariant[] = [
  "default",
  "secondary",
  "outline",
  "destructive",
  "success",
  "info",
];

const SPINNER_VARIANTS: SpinnerVariant[] = ["blocks", "bars", "ring"];
const SPINNER_SIZES: SpinnerSize[] = ["xs", "sm", "md", "lg", "xl"];
const ICON_SIZES: IconSize[] = ["xs", "sm", "md", "lg", "xl"];
const PLACEMENTS: Placement[] = [
  "top",
  "top-start",
  "top-end",
  "bottom",
  "bottom-start",
  "bottom-end",
  "left",
  "right",
];
const ALL_ICONS = Object.keys(ICONS) as IconName[];

const GRID_COL_OPTIONS: number[] = [1, 2, 3, 4];
const GRID_GAP_OPTIONS: SpaceToken[] = [0, 1, 2, 3, 4, 6, 8];
const STACK_DIRECTIONS: StackDirection[] = [
  "row",
  "column",
  "row-reverse",
  "column-reverse",
];
const STACK_ALIGNS: StackAlign[] = [
  "start",
  "center",
  "end",
  "stretch",
  "baseline",
];
const STACK_JUSTIFIES: StackJustify[] = [
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
];
const AVATAR_PRESET_SIZES = Object.keys(
  AVATAR_SIZES,
) as (keyof typeof AVATAR_SIZES)[];
const CARD_VARIANTS: CardVariant[] = [
  "default",
  "outlined",
  "elevated",
  "ghost",
];
const CARD_PADDINGS: CardPadding[] = ["none", "sm", "md", "lg"];
const AVATAR_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#2563eb"/><circle cx="32" cy="24" r="12" fill="#ffffff"/><path d="M12 62c0-12 9-20 20-20s20 8 20 20" fill="#ffffff"/></svg>',
)}`;

const ROLE_OPTIONS: ComboboxOption[] = [
  { label: "Frontend Engineer", value: "frontend" },
  { label: "Backend Engineer", value: "backend" },
  { label: "Fullstack Engineer", value: "fullstack" },
  { label: "Designer", value: "designer" },
  { label: "Product Manager (Unavailable)", value: "pm", disabled: true },
];

const PLAN_OPTIONS: RadioOption[] = [
  { label: "Free", value: "free", description: "Up to 3 projects" },
  {
    label: "Pro",
    value: "pro",
    description: "Unlimited projects & priority support",
  },
  {
    label: "Enterprise (Unavailable)",
    value: "enterprise",
    description: "Custom SLA",
    disabled: true,
  },
];

export function App() {
  // Button state
  const [btnLoading, setBtnLoading] = createSignal(false);
  const [btnDisabled, setBtnDisabled] = createSignal(false);

  // Icon filter
  const [iconQuery, setIconQuery] = createSignal("");
  const filteredIcons = createMemo(() => {
    const q = iconQuery().trim().toLowerCase();
    return q ? ALL_ICONS.filter((name) => name.includes(q)) : ALL_ICONS;
  });

  // Tooltip component state
  const [tipPlacement, setTipPlacement] = createSignal<Placement>("top");
  const [tipText, setTipText] = createSignal("Helpful tooltip content");
  const [tipDisabled, setTipDisabled] = createSignal(false);

  // createDisclosure demo
  const disclosure = createDisclosure();

  // createClickOutside demo
  const outsideMenu = createDisclosure();
  const [outsideCount, setOutsideCount] = createSignal(0);
  let outsideBoxRef: HTMLDivElement | undefined;
  createClickOutside(
    () => outsideBoxRef,
    () => {
      setOutsideCount((c) => c + 1);
      outsideMenu.close();
    },
    { enabled: outsideMenu.isOpen },
  );

  // createPosition demo
  const [posOpen, setPosOpen] = createSignal(false);
  const [posPlacement, setPosPlacement] =
    createSignal<Placement>("bottom-start");
  const pos = createPosition(() => ({
    placement: posPlacement(),
    offset: 8,
    open: posOpen,
  }));

  // createTooltip primitive demo
  const [rawTipEl, setRawTipEl] = createSignal<HTMLSpanElement | undefined>();
  createTooltip(rawTipEl, () => ({
    content: "Attached via createTooltip() primitive",
    placement: "right",
    delay: 150,
  }));

  // Grid + Stack demo
  const [gridCols, setGridCols] = createSignal(3);
  const [gridGap, setGridGap] = createSignal<SpaceToken>(3);
  const [stackDirection, setStackDirection] =
    createSignal<StackDirection>("row");
  const [stackAlign, setStackAlign] = createSignal<StackAlign>("center");
  const [stackJustify, setStackJustify] = createSignal<StackJustify>("start");
  const [stackWrap, setStackWrap] = createSignal(false);

  // Avatar demo
  const [avatarShape, setAvatarShape] = createSignal<AvatarShape>("circle");

  // Forms demo
  const form = createForm(
    {
      name: "",
      email: "",
      role: null as string | null,
      date: "",
      terms: false as boolean,
      notifications: false as boolean,
      bio: "",
      plan: null as string | null,
    },
    (p) => {
      required(p.name, { message: "Name is required" });
      minLength(p.name, 2, {
        message: "Name must be at least 2 characters",
      });
      required(p.email, { message: "Email is required" });
      email(p.email, { message: "Enter a valid email address" });
      required(p.role as FieldPath<string | number | null>, {
        message: "Please select a role",
      });
      required(p.date, { message: "Please select a date" });
      validate(p.terms as FieldPath<boolean>, ({ value }) =>
        value
          ? null
          : { kind: "required", message: "You must accept the terms" },
      );
      minLength(p.bio, 10, {
        message: "Bio must be at least 10 characters",
      });
      required(p.plan as FieldPath<string | number | boolean | null>, {
        message: "Please select a plan",
      });
    },
  );
  const [submittedValues, setSubmittedValues] = createSignal<string | null>(
    null,
  );

  // Standalone form controls demo
  const [standaloneText, setStandaloneText] = createSignal("");
  const [standaloneRole, setStandaloneRole] = createSignal<
    string | number | null
  >("frontend");
  const [standaloneDate, setStandaloneDate] = createSignal("2026-11-27");
  const [isoDate, setIsoDate] = createSignal("");
  const [standaloneChecked, setStandaloneChecked] = createSignal(true);
  const [standaloneSwitch, setStandaloneSwitch] = createSignal(false);
  const [standaloneBio, setStandaloneBio] = createSignal("");
  const [standalonePlan, setStandalonePlan] = createSignal<
    string | number | boolean | null
  >("pro");

  return (
    <div class="pg-layout">
      <header class="pg-header">
        <div>
          <h1 class="pg-title">raia-ui Playground</h1>
          <p class="pg-subtitle">
            Interactive showcase of existing UI components and headless
            primitives.
          </p>
        </div>
        <nav class="pg-nav" aria-label="Sections">
          <a href="#components">Components</a>
          <a href="#forms">Forms</a>
          <a href="#primitives">Primitives</a>
        </nav>
      </header>

      <h2 id="components" class="pg-section-heading">
        Components
      </h2>

      <div class="pg-grid">
        {/* Button */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Button</h3>
              <p class="pg-card-desc">
                Variants, sizes, icons, loading and disabled states, and
                polymorphic rendering.
              </p>
            </div>
            <div class="pg-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setBtnLoading((v) => !v)}
              >
                {btnLoading() ? "Stop Loading" : "Toggle Loading"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setBtnDisabled((v) => !v)}
              >
                {btnDisabled() ? "Enable" : "Disable"}
              </Button>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Variants</span>
            <div class="pg-row">
              <For each={BUTTON_VARIANTS}>
                {(variant) => (
                  <Button
                    variant={variant}
                    isLoading={btnLoading()}
                    disabled={btnDisabled()}
                  >
                    {variant}
                  </Button>
                )}
              </For>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Input</span>
            <div class="pg-row">
              <Input />
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Sizes &amp; Icons</span>
            <div class="pg-row">
              <For each={BUTTON_SIZES}>
                {(size) => (
                  <Button
                    size={size}
                    isLoading={btnLoading()}
                    disabled={btnDisabled()}
                  >
                    Size {size}
                  </Button>
                )}
              </For>
              <Button
                size="icon"
                variant="outline"
                aria-label="Add item"
                isLoading={btnLoading()}
                disabled={btnDisabled()}
              >
                <Icon name="plus" />
              </Button>
              <Button
                variant="secondary"
                isLoading={btnLoading()}
                disabled={btnDisabled()}
              >
                <Icon name="download" size="sm" />
                Download
              </Button>
              <Button as="a" variant="link">
                Anchor link
                <Icon name="external-link" size="xs" />
              </Button>
            </div>
          </div>
        </section>

        {/* Badge */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Badge</h3>
              <p class="pg-card-desc">
                Status and category labels across all variants.
              </p>
            </div>
          </div>
          <div class="pg-row">
            <For each={BADGE_VARIANTS}>
              {(variant) => <Badge variant={variant}>{variant}</Badge>}
            </For>
          </div>
        </section>

        {/* Divider */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Divider</h3>
              <p class="pg-card-desc">
                Horizontal, labeled, dashed, and vertical separators.
              </p>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Horizontal</span>
            <Divider />
          </div>

          <div class="pg-group">
            <span class="pg-label">With Label &amp; Dashed</span>
            <Divider>or continue with</Divider>
            <Divider dashed>dashed section</Divider>
          </div>

          <div class="pg-group">
            <span class="pg-label">Vertical</span>
            <div class="pg-vertical-demo">
              <span>Docs</span>
              <Divider orientation="vertical" decorative />
              <span>API</span>
              <Divider orientation="vertical" dashed decorative />
              <span>Changelog</span>
            </div>
          </div>
        </section>

        {/* Spinner */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Spinner</h3>
              <p class="pg-card-desc">
                Loading indicators in blocks, bars, and ring variants.
              </p>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Variants</span>
            <div class="pg-row">
              <For each={SPINNER_VARIANTS}>
                {(variant) => (
                  <div class="pg-spinner-cell">
                    <Spinner
                      variant={variant}
                      size="lg"
                      label={`${variant} spinner`}
                    />
                    <span>{variant}</span>
                  </div>
                )}
              </For>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Sizes</span>
            <div class="pg-row">
              <For each={SPINNER_SIZES}>
                {(size) => (
                  <div class="pg-spinner-cell">
                    <Spinner size={size} label={`Size ${size}`} />
                    <span>{String(size)}</span>
                  </div>
                )}
              </For>
            </div>
          </div>
        </section>

        {/* Icon */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Icon ({ALL_ICONS.length})</h3>
              <p class="pg-card-desc">
                Built-in SVG icon set with preset sizes.
              </p>
            </div>
            <input
              class="pg-input"
              type="search"
              placeholder="Filter icons..."
              value={iconQuery()}
              onInput={(e) => setIconQuery(e.currentTarget.value)}
            />
          </div>

          <div class="pg-group">
            <span class="pg-label">Sizes</span>
            <div class="pg-row">
              <For each={ICON_SIZES}>
                {(size) => (
                  <div class="pg-row">
                    <Icon name="settings" size={size} />
                    <span class="pg-code">{String(size)}</span>
                  </div>
                )}
              </For>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Catalog</span>
            <div class="pg-icon-grid">
              <For each={filteredIcons()}>
                {(name) => (
                  <div class="pg-icon-item">
                    <Icon name={name} size="md" />
                    <span>{name}</span>
                  </div>
                )}
              </For>
            </div>
          </div>
        </section>

        {/* Tooltip */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Tooltip</h3>
              <p class="pg-card-desc">
                Hover or focus triggers with reactive placement, content, and
                disabled props.
              </p>
            </div>
          </div>

          <div class="pg-group">
            <div class="pg-controls">
              <label class="pg-row">
                <span class="pg-label">Placement</span>
                <select
                  class="pg-select"
                  value={tipPlacement()}
                  onChange={(e) =>
                    setTipPlacement(e.currentTarget.value as Placement)
                  }
                >
                  <For each={PLACEMENTS}>
                    {(p) => <option value={p}>{p}</option>}
                  </For>
                </select>
              </label>

              <label class="pg-row">
                <span class="pg-label">Content</span>
                <input
                  class="pg-input"
                  type="text"
                  value={tipText()}
                  onInput={(e) => setTipText(e.currentTarget.value)}
                />
              </label>

              <Button
                size="sm"
                variant="outline"
                onClick={() => setTipDisabled((d) => !d)}
              >
                {tipDisabled() ? "Enable Tooltip" : "Disable Tooltip"}
              </Button>
            </div>

            <div class="pg-row">
              <Tooltip
                content={tipText()}
                placement={tipPlacement()}
                disabled={tipDisabled()}
              >
                <Button variant="primary">Hover or focus me</Button>
              </Tooltip>

              <Tooltip content="Bottom placement" placement="bottom">
                <Button variant="outline">Bottom</Button>
              </Tooltip>

              <Tooltip content="Right placement" placement="right">
                <Button variant="outline">Right</Button>
              </Tooltip>
            </div>
          </div>
        </section>

        {/* Grid + Stack */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Grid + Stack</h3>
              <p class="pg-card-desc">
                Layout primitives for equal-column grids and flex-based stacks.
              </p>
            </div>
            <span class="pg-code">
              grid: {gridCols()} cols / gap {String(gridGap())}
            </span>
          </div>

          <div class="pg-group">
            <div class="pg-controls">
              <label class="pg-row">
                <span class="pg-label">Cols</span>
                <select
                  class="pg-select"
                  value={gridCols()}
                  onChange={(e) => setGridCols(Number(e.currentTarget.value))}
                >
                  <For each={GRID_COL_OPTIONS}>
                    {(cols) => <option value={cols}>{cols}</option>}
                  </For>
                </select>
              </label>

              <label class="pg-row">
                <span class="pg-label">Gap</span>
                <select
                  class="pg-select"
                  value={String(gridGap())}
                  onChange={(e) =>
                    setGridGap(Number(e.currentTarget.value) as SpaceToken)
                  }
                >
                  <For each={GRID_GAP_OPTIONS}>
                    {(gap) => <option value={gap}>{gap}</option>}
                  </For>
                </select>
              </label>
            </div>

            <Grid cols={gridCols()} gap={gridGap()} rowGap={4} align="stretch">
              <For each={[1, 2, 3, 4, 5, 6]}>
                {(item) => (
                  <div
                    class="pg-layout-cell"
                    style={{ "text-align": "center" }}
                  >
                    Item {item}
                  </div>
                )}
              </For>
            </Grid>
          </div>

          <div class="pg-group">
            <span class="pg-label">Responsive auto-fit (minColWidth)</span>
            <Grid minColWidth="180px" gap={2}>
              <For each={["One", "Two", "Three", "Four", "Five"]}>
                {(item) => <div class="pg-layout-cell">{item}</div>}
              </For>
            </Grid>
          </div>

          <div class="pg-group">
            <div class="pg-controls">
              <label class="pg-row">
                <span class="pg-label">Direction</span>
                <select
                  class="pg-select"
                  value={stackDirection()}
                  onChange={(e) =>
                    setStackDirection(e.currentTarget.value as StackDirection)
                  }
                >
                  <For each={STACK_DIRECTIONS}>
                    {(direction) => (
                      <option value={direction}>{direction}</option>
                    )}
                  </For>
                </select>
              </label>

              <label class="pg-row">
                <span class="pg-label">Align</span>
                <select
                  class="pg-select"
                  value={stackAlign()}
                  onChange={(e) =>
                    setStackAlign(e.currentTarget.value as StackAlign)
                  }
                >
                  <For each={STACK_ALIGNS}>
                    {(align) => <option value={align}>{align}</option>}
                  </For>
                </select>
              </label>

              <label class="pg-row">
                <span class="pg-label">Justify</span>
                <select
                  class="pg-select"
                  value={stackJustify()}
                  onChange={(e) =>
                    setStackJustify(e.currentTarget.value as StackJustify)
                  }
                >
                  <For each={STACK_JUSTIFIES}>
                    {(justify) => <option value={justify}>{justify}</option>}
                  </For>
                </select>
              </label>

              <Button
                size="sm"
                variant="outline"
                onClick={() => setStackWrap((v) => !v)}
              >
                Wrap: {stackWrap() ? "on" : "off"}
              </Button>
            </div>

            <Stack
              direction={stackDirection()}
              align={stackAlign()}
              justify={stackJustify()}
              gap={2}
              wrap={stackWrap()}
            >
              <For each={["A", "B", "C", "D"]}>
                {(item) => <div class="pg-layout-cell">Stack {item}</div>}
              </For>
            </Stack>
          </div>
        </section>

        {/* Avatar */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Avatar</h3>
              <p class="pg-card-desc">
                Image, initials, and icon fallbacks with preset or custom sizes.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                setAvatarShape((s) => (s === "circle" ? "square" : "circle"))
              }
            >
              Shape: {avatarShape()}
            </Button>
          </div>

          <div class="pg-group">
            <span class="pg-label">Sizes ({avatarShape()})</span>
            <div class="pg-row">
              <For each={AVATAR_PRESET_SIZES}>
                {(size) => (
                  <div class="pg-spinner-cell">
                    <Avatar
                      src={AVATAR_IMAGE}
                      alt="Ada Lovelace"
                      name="Ada Lovelace"
                      size={size}
                      shape={avatarShape()}
                    />
                    <span>
                      {size} / {AVATAR_SIZES[size]}px
                    </span>
                  </div>
                )}
              </For>
              <div class="pg-spinner-cell">
                <Avatar name="Custom 56" size={56} shape={avatarShape()} />
                <span>56px</span>
              </div>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Fallbacks</span>
            <div class="pg-row">
              <div class="pg-spinner-cell">
                <Avatar name="Grace Hopper" size="xl" shape="circle" />
                <span>name to initials</span>
              </div>
              <div class="pg-spinner-cell">
                <Avatar name="Radia" size="xl" shape="circle" />
                <span>single word</span>
              </div>
              <div class="pg-spinner-cell">
                <Avatar initials="AL" size="xl" shape="circle" />
                <span>explicit initials</span>
              </div>
              <div class="pg-spinner-cell">
                <Avatar
                  src="/this-avatar-does-not-exist.png"
                  name="Broken Image"
                  size="xl"
                  shape="circle"
                />
                <span>broken image</span>
              </div>
              <div class="pg-spinner-cell">
                <Avatar size="xl" shape="circle" />
                <span>icon fallback</span>
              </div>
            </div>
          </div>
        </section>

        {/* Card */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">Card</h3>
              <p class="pg-card-desc">
                Compound card with variants, padding levels, and header/footer
                slots.
              </p>
            </div>
          </div>

          <div class="pg-group">
            <span class="pg-label">Variants (implicit header)</span>
            <Grid cols={2} gap={3}>
              <For each={CARD_VARIANTS}>
                {(variant) => (
                  <Card.Root
                    variant={variant}
                    title={variant}
                    description={`${variant} card variant`}
                  >
                    <Card.Body>
                      <span class="pg-code">Card body</span>
                    </Card.Body>
                  </Card.Root>
                )}
              </For>
            </Grid>
          </div>

          <div class="pg-group">
            <span class="pg-label">Padding</span>
            <Grid cols={4} gap={2}>
              <For each={CARD_PADDINGS}>
                {(padding) => (
                  <Card.Root variant="outlined" padding={padding} interactive>
                    <Card.Body>
                      <span class="pg-code">padding: {padding}</span>
                    </Card.Body>
                  </Card.Root>
                )}
              </For>
            </Grid>
          </div>

          <div class="pg-group">
            <span class="pg-label">Composed: Header + Footer</span>
            <Card.Root variant="elevated" padding="md">
              <Card.Header
                title="Team member"
                description="Composed card parts"
              >
                <Badge variant="success">Active</Badge>
              </Card.Header>
              <Card.Body>
                <Stack direction="column" gap={3} align="start">
                  <Stack gap={2} align="center">
                    <Avatar
                      src={AVATAR_IMAGE}
                      alt="Ada Lovelace"
                      name="Ada Lovelace"
                      size="lg"
                      shape="circle"
                    />
                    <div>
                      <strong>Ada Lovelace</strong>
                      <div class="pg-card-desc">Frontend Engineer</div>
                    </div>
                  </Stack>
                  <p class="pg-card-desc">
                    Builds accessible interfaces and teaches playground demos.
                  </p>
                </Stack>
              </Card.Body>
              <Card.Footer>
                <Stack gap={2}>
                  <Button size="sm">Follow</Button>
                  <Button size="sm" variant="outline">
                    Message
                  </Button>
                </Stack>
              </Card.Footer>
            </Card.Root>
          </div>
        </section>
      </div>

      <h2 id="forms" class="pg-section-heading">
        Forms
      </h2>

      <div class="pg-grid">
        {/* createForm + Input + Combobox + DatePicker + Checkbox + Switch + Textarea + RadioGroup */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">
                createForm + Input + Combobox + DatePicker + Checkbox + Switch +
                Textarea + RadioGroup
              </h3>
              <p class="pg-card-desc">
                Schema-validated form with field-level touched/dirty/error
                state.
              </p>
            </div>
            <div class="pg-row">
              <Badge variant={form().valid() ? "success" : "secondary"}>
                {form().valid() ? "Valid" : "Incomplete"}
              </Badge>
              <Badge variant={form().dirty() ? "info" : "outline"}>
                {form().dirty() ? "Dirty" : "Clean"}
              </Badge>
            </div>
          </div>

          <form
            class="pg-form"
            onSubmit={form.submit(async (values) => {
              setSubmittedValues(JSON.stringify(values, null, 2));
            })}
          >
            <div class="pg-form-grid">
              <div class="pg-field">
                <label class="pg-field-label" for="pg-form-name">
                  Name
                </label>
                <Input
                  id="pg-form-name"
                  field={form.name as unknown as FieldNode<string | number>}
                  placeholder="Ada Lovelace"
                />
                <Show when={form.name().invalid() && form.name().firstError()}>
                  {(msg) => <p class="pg-field-error">{msg()}</p>}
                </Show>
              </div>

              <div class="pg-field">
                <label class="pg-field-label" for="pg-form-email">
                  Email
                </label>
                <Input
                  id="pg-form-email"
                  type="email"
                  field={form.email as unknown as FieldNode<string | number>}
                  placeholder="ada@example.com"
                />
                <Show
                  when={form.email().invalid() && form.email().firstError()}
                >
                  {(msg) => <p class="pg-field-error">{msg()}</p>}
                </Show>
              </div>

              <div class="pg-field">
                <span class="pg-field-label">Role</span>
                <Combobox
                  field={form.role as FieldNode<string | number | null>}
                  options={ROLE_OPTIONS}
                  placeholder="Choose a role..."
                  clearable
                />
                <Show when={form.role().invalid() && form.role().firstError()}>
                  {(msg) => <p class="pg-field-error">{msg()}</p>}
                </Show>
              </div>

              <div class="pg-field">
                <label class="pg-field-label" for="pg-form-date">
                  Start Date
                </label>
                <DatePicker
                  id="pg-form-date"
                  field={form.date}
                  placeholder="DD/MM/YYYY"
                />
                <Show when={form.date().invalid() && form.date().firstError()}>
                  {(msg) => <p class="pg-field-error">{msg()}</p>}
                </Show>
              </div>

              <div class="pg-field">
                <div class="pg-row">
                  <Checkbox
                    id="pg-form-terms"
                    field={form.terms as FieldNode<boolean>}
                    required
                  />
                  <label class="pg-field-label" for="pg-form-terms">
                    Accept terms &amp; conditions
                  </label>
                </div>
                <Show
                  when={form.terms().invalid() && form.terms().firstError()}
                >
                  {(msg) => <p class="pg-field-error">{msg()}</p>}
                </Show>
              </div>

              <div class="pg-field">
                <div class="pg-row">
                  <SwitchRadio
                    id="pg-form-notifications"
                    field={form.notifications as FieldNode<boolean>}
                  />
                  <label class="pg-field-label" for="pg-form-notifications">
                    Email notifications
                  </label>
                </div>
              </div>

              <div class="pg-field">
                <label class="pg-field-label" for="pg-form-bio">
                  Bio (optional, min 10 chars)
                </label>
                <Textarea
                  id="pg-form-bio"
                  field={form.bio}
                  placeholder="Tell us about yourself..."
                  rows={3}
                />
                <Show when={form.bio().invalid() && form.bio().firstError()}>
                  {(msg) => <p class="pg-field-error">{msg()}</p>}
                </Show>
              </div>

              <div class="pg-field">
                <span class="pg-field-label">Plan</span>
                <RadioGroup
                  id="pg-form-plan"
                  field={
                    form.plan as FieldNode<string | number | boolean | null>
                  }
                  options={PLAN_OPTIONS}
                  required
                />
                <Show when={form.plan().invalid() && form.plan().firstError()}>
                  {(msg) => <p class="pg-field-error">{msg()}</p>}
                </Show>
              </div>
            </div>

            <div class="pg-row">
              <Button type="submit" isLoading={form().submitting()}>
                Submit
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  form.reset();
                  setSubmittedValues(null);
                }}
              >
                Reset
              </Button>
            </div>

            <Show when={submittedValues()}>
              {(json) => <pre class="pg-pre">{json()}</pre>}
            </Show>
          </form>
        </section>

        {/* Standalone Input, Combobox, DatePicker, Checkbox, Switch, Textarea & RadioGroup */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">
                Standalone Input, Combobox, DatePicker, Checkbox, Switch,
                Textarea &amp; RadioGroup
              </h3>
              <p class="pg-card-desc">
                Controlled usage without createForm via value and onChange.
              </p>
            </div>
          </div>

          <div class="pg-form-grid">
            <div class="pg-field">
              <span class="pg-field-label">
                Controlled Input ({String(standaloneText() || "empty")})
              </span>
              <Input
                type="search"
                value={standaloneText()}
                onChange={(val) => setStandaloneText(String(val))}
                placeholder="Type something..."
              />
            </div>

            <div class="pg-field">
              <span class="pg-field-label">
                Controlled Combobox ({String(standaloneRole() ?? "none")})
              </span>
              <Combobox
                value={standaloneRole()}
                onChange={setStandaloneRole}
                options={ROLE_OPTIONS}
                clearable
              />
            </div>

            <div class="pg-field">
              <span class="pg-field-label">
                Controlled DatePicker ({standaloneDate() || "none"})
              </span>
              <DatePicker
                value={standaloneDate()}
                onChange={setStandaloneDate}
                clearable
              />
            </div>

            <div class="pg-field">
              <span class="pg-field-label">
                Custom Format YYYY-MM-DD ({isoDate() || "none"})
              </span>
              <DatePicker
                value={isoDate()}
                onChange={setIsoDate}
                format="YYYY-MM-DD"
                placeholder="YYYY-MM-DD"
              />
            </div>

            <div class="pg-field">
              <span class="pg-field-label">
                Controlled &amp; Indeterminate Checkbox (
                {standaloneChecked() ? "checked" : "unchecked"})
              </span>
              <div class="pg-row">
                <label class="pg-row">
                  <Checkbox
                    value={standaloneChecked()}
                    onChange={setStandaloneChecked}
                  />
                  <span class="pg-label">Controlled</span>
                </label>
                <label class="pg-row">
                  <Checkbox indeterminate value={false} />
                  <span class="pg-label">Indeterminate</span>
                </label>
              </div>
            </div>

            <div class="pg-field">
              <span class="pg-field-label">
                Controlled Switch ({standaloneSwitch() ? "on" : "off"})
              </span>
              <div class="pg-row">
                <label class="pg-row">
                  <SwitchRadio
                    value={standaloneSwitch()}
                    onChange={setStandaloneSwitch}
                  />
                  <span class="pg-label">Controlled</span>
                </label>
              </div>
            </div>

            <div class="pg-field">
              <span class="pg-field-label">
                Auto-resizing Textarea ({standaloneBio().length} chars)
              </span>
              <Textarea
                value={standaloneBio()}
                onChange={setStandaloneBio}
                autoResize
                rows={2}
                placeholder="Type to auto-expand..."
              />
            </div>

            <div class="pg-field">
              <span class="pg-field-label">
                Horizontal RadioGroup ({String(standalonePlan() ?? "none")})
              </span>
              <RadioGroup
                value={standalonePlan()}
                onChange={setStandalonePlan}
                options={PLAN_OPTIONS}
                orientation="horizontal"
              />
            </div>

            <div class="pg-field">
              <span class="pg-field-label">Invalid &amp; Disabled States</span>
              <div class="pg-row">
                <Input invalid value="Invalid value" />
                <Input disabled value="Disabled input" />
                <DatePicker invalid value="2026-11-27" />
                <DatePicker disabled value="2026-11-27" />
                <Checkbox invalid value={false} />
                <Checkbox disabled value={true} />
                <SwitchRadio invalid value={false} />
                <SwitchRadio disabled value={true} />
                <Textarea invalid value="Invalid textarea" rows={2} />
                <Textarea disabled value="Disabled textarea" rows={2} />
                <RadioGroup
                  invalid
                  value={null}
                  options={[
                    { label: "Option A", value: "a" },
                    { label: "Option B", value: "b" },
                  ]}
                  orientation="horizontal"
                />
                <RadioGroup
                  disabled
                  value="a"
                  options={[
                    { label: "Option A", value: "a" },
                    { label: "Option B", value: "b" },
                  ]}
                  orientation="horizontal"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <h2 id="primitives" class="pg-section-heading">
        Primitives
      </h2>

      <div class="pg-grid">
        {/* createDisclosure */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">createDisclosure</h3>
              <p class="pg-card-desc">
                Boolean open/close/toggle state helper for panels, modals, and
                menus.
              </p>
            </div>
            <Badge variant={disclosure.isOpen() ? "success" : "secondary"}>
              {disclosure.isOpen() ? "Open" : "Closed"}
            </Badge>
          </div>

          <div class="pg-row">
            <Button size="sm" onClick={disclosure.open}>
              Open
            </Button>
            <Button size="sm" variant="outline" onClick={disclosure.close}>
              Close
            </Button>
            <Button size="sm" variant="secondary" onClick={disclosure.toggle}>
              Toggle
            </Button>
          </div>

          <Show when={disclosure.isOpen()}>
            <div class="pg-disclosure-panel">
              Disclosure content is visible. Use{" "}
              <span class="pg-code">close()</span> or{" "}
              <span class="pg-code">toggle()</span> to hide it.
            </div>
          </Show>
        </section>

        {/* createClickOutside */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">createClickOutside</h3>
              <p class="pg-card-desc">
                Detects pointer events outside a target element while enabled.
              </p>
            </div>
            <Badge variant="info">Outside clicks: {outsideCount()}</Badge>
          </div>

          <div class="pg-popover-wrap" ref={outsideBoxRef}>
            <Button variant="outline" onClick={outsideMenu.toggle}>
              {outsideMenu.isOpen() ? "Click outside to close" : "Open Popover"}
            </Button>
            <Show when={outsideMenu.isOpen()}>
              <div class="pg-popover-box">
                Clicking inside this box keeps it open. Clicking anywhere
                outside triggers <span class="pg-code">createClickOutside</span>{" "}
                and closes it.
              </div>
            </Show>
          </div>
        </section>

        {/* createPosition */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">createPosition</h3>
              <p class="pg-card-desc">
                Computes viewport-clamped floating coordinates relative to an
                anchor element.
              </p>
            </div>
            <span class="pg-code">
              x: {pos.x()}px, y: {pos.y()}px, resolved:{" "}
              {pos.resolvedPlacement()}
            </span>
          </div>

          <div class="pg-group">
            <div class="pg-controls">
              <label class="pg-row">
                <span class="pg-label">Placement</span>
                <select
                  class="pg-select"
                  value={posPlacement()}
                  onChange={(e) =>
                    setPosPlacement(e.currentTarget.value as Placement)
                  }
                >
                  <For each={PLACEMENTS}>
                    {(p) => <option value={p}>{p}</option>}
                  </For>
                </select>
              </label>

              <Button size="sm" onClick={() => setPosOpen((o) => !o)}>
                {posOpen() ? "Hide Floating Box" : "Show Floating Box"}
              </Button>
            </div>

            <div class="pg-position-stage">
              <div ref={pos.setAnchor} class="pg-position-anchor">
                Anchor Element
              </div>
              <Show when={posOpen()}>
                <div
                  ref={pos.setFloating}
                  class="pg-position-floating"
                  style={{ left: `${pos.x()}px`, top: `${pos.y()}px` }}
                >
                  I'm a Floating popup
                </div>
              </Show>
            </div>
          </div>
        </section>

        {/* createTooltip */}
        <section class="pg-card">
          <div class="pg-card-header">
            <div>
              <h3 class="pg-card-title">createTooltip</h3>
              <p class="pg-card-desc">
                Headless tooltip primitive attached directly to any DOM element
                ref.
              </p>
            </div>
          </div>

          <span ref={setRawTipEl} tabindex="0" class="pg-tooltip-target">
            <Icon name="info" size="sm" />
            Hover or focus this span
          </span>

          <Tooltip content="Eu sou uma tooltip">
            <span tabindex="0" class="pg-tooltip-target">
              <Icon name="info" size="sm" />
              Hover or focus this span
            </span>
          </Tooltip>
        </section>
      </div>
    </div>
  );
}
