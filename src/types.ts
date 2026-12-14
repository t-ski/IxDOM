export interface InteractivityChecks {
    disconnected: boolean;
    modalBlocked: boolean;
    hidden: boolean;
    inert: boolean;
    disabled: boolean;
    ariaHidden: boolean;
    ariaDisabled: boolean;
    transparent: boolean;
    invisible: boolean;
    unclickable: boolean;
    unrendered: boolean;
    collapsed: boolean;
    clipped: boolean;
    offScrolled: boolean;
    offViewport: boolean;
    occluded: boolean;
}

export interface InteractivityOptions {
    // Ancestors have been verified by the caller: checks that apply to an element through its ancestors only regard the element
    skipParentChecks: boolean;
}

export interface InteractivityFilterOptions {
    // Per-tag check overrides, keyed by tag name: cascading ones also apply to descendants
    elementOverrideChecks: { [ key: string ]: Partial<InteractivityChecks>; } | Map<string, Partial<InteractivityChecks>>;
    // Copy to filter instead of a fresh clone: the DOM itself to filter in place
    virtualDOM?: Document | Element;
    onNonInteractive?: (liveElement: Element, reason: InteractivityResult["reason"]) => void;
    // Filter into same-origin frames
    crossFrame: boolean;
}

export interface InteractivityResult {
    isInteractive: boolean;
    reason?: "notElement" | keyof InteractivityChecks;
    // Not interactive itself, yet part of what a user sees and operates in its place: pointer events pass through
    // it, or only its own ancestors or controls (e.g., a link stretched across it) lie above it.
    // Its text remains content of its surroundings.
    isContent?: boolean;
}
