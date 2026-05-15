import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet
} from "./chunk-WUNZCLHZ.js";
import {
  DomSanitizer,
  Title
} from "./chunk-A74BI5AI.js";
import {
  HttpClient,
  provideHttpClient,
  withInterceptorsFromDi
} from "./chunk-YUB23HQ4.js";
import "./chunk-AOYP3D2N.js";
import {
  AsyncPipe,
  CommonModule,
  DatePipe,
  Location,
  LocationStrategy,
  NgClass,
  NgComponentOutlet,
  NgTemplateOutlet,
  SlicePipe,
  ViewportScroller
} from "./chunk-L3ZI2MO5.js";
import {
  getDOM
} from "./chunk-S4VHKTDF.js";
import {
  APP_INITIALIZER,
  ApplicationRef,
  BehaviorSubject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ComponentFactoryResolver$1,
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  EventEmitter,
  Host,
  HostBinding,
  HostListener,
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgModuleFactory,
  NgZone,
  Optional,
  Output,
  Pipe,
  Renderer2,
  RuntimeError,
  Self,
  SkipSelf,
  Subject,
  Version,
  ViewChild,
  ViewContainerRef,
  afterNextRender,
  assertInInjectionContext,
  assertNotInReactiveContext,
  booleanAttribute,
  combineLatest,
  computed,
  debounceTime,
  distinctUntilChanged,
  effect,
  filter,
  forkJoin,
  forwardRef,
  from,
  fromEvent,
  inject,
  input,
  isPromise,
  isSubscribable,
  linkedSignal,
  map,
  reflectComponentType,
  setClassMetadata,
  signal,
  takeUntil,
  untracked,
  viewChild,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalBranchCreate,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefinePipe,
  ɵɵdirectiveInject,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵinject,
  ɵɵinterpolate,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery,
  ɵɵviewQuerySignal
} from "./chunk-PYC4GTGU.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-EIB7IA3J.js";

// ../../node_modules/@angular/core/fesm2022/rxjs-interop.mjs
function toSignal(source, options) {
  typeof ngDevMode !== "undefined" && ngDevMode && assertNotInReactiveContext(toSignal, "Invoking `toSignal` causes new subscriptions every time. Consider moving `toSignal` outside of the reactive context and read the signal value where needed.");
  const requiresCleanup = !options?.manualCleanup;
  if (ngDevMode && requiresCleanup && !options?.injector) {
    assertInInjectionContext(toSignal);
  }
  const cleanupRef = requiresCleanup ? options?.injector?.get(DestroyRef) ?? inject(DestroyRef) : null;
  const equal = makeToSignalEqual(options?.equal);
  let state;
  if (options?.requireSync) {
    state = signal({
      kind: 0
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options?.debugName, "state") : void 0));
  } else {
    state = signal({
      kind: 1,
      value: options?.initialValue
    }, __spreadValues({
      equal
    }, ngDevMode ? createDebugNameObject(options?.debugName, "state") : void 0));
  }
  let destroyUnregisterFn;
  const sub = source.subscribe({
    next: (value) => state.set({
      kind: 1,
      value
    }),
    error: (error) => {
      state.set({
        kind: 2,
        error
      });
      destroyUnregisterFn?.();
    },
    complete: () => {
      destroyUnregisterFn?.();
    }
  });
  if (options?.requireSync && state().kind === 0) {
    throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
  }
  destroyUnregisterFn = cleanupRef?.onDestroy(sub.unsubscribe.bind(sub));
  return computed(() => {
    const current = state();
    switch (current.kind) {
      case 1:
        return current.value;
      case 2:
        throw current.error;
      case 0:
        throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
    }
  }, __spreadValues({
    equal: options?.equal
  }, ngDevMode ? createDebugNameObject(options?.debugName, "source") : void 0));
}
function makeToSignalEqual(userEquality = Object.is) {
  return (a, b) => a.kind === 1 && b.kind === 1 && userEquality(a.value, b.value);
}
function createDebugNameObject(toSignalDebugName, internalSignalDebugName) {
  return {
    debugName: `toSignal${toSignalDebugName ? "#" + toSignalDebugName : ""}.${internalSignalDebugName}`
  };
}

// ../../node_modules/@angular/forms/fesm2022/forms.mjs
var BaseControlValueAccessor = class _BaseControlValueAccessor {
  _renderer;
  _elementRef;
  onChange = (_) => {
  };
  onTouched = () => {
  };
  constructor(_renderer, _elementRef) {
    this._renderer = _renderer;
    this._elementRef = _elementRef;
  }
  setProperty(key, value) {
    this._renderer.setProperty(this._elementRef.nativeElement, key, value);
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  setDisabledState(isDisabled) {
    this.setProperty("disabled", isDisabled);
  }
  static ɵfac = function BaseControlValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BaseControlValueAccessor)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _BaseControlValueAccessor
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BaseControlValueAccessor, [{
    type: Directive
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }], null);
})();
var BuiltInControlValueAccessor = class _BuiltInControlValueAccessor extends BaseControlValueAccessor {
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵBuiltInControlValueAccessor_BaseFactory;
    return function BuiltInControlValueAccessor_Factory(__ngFactoryType__) {
      return (ɵBuiltInControlValueAccessor_BaseFactory || (ɵBuiltInControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_BuiltInControlValueAccessor)))(__ngFactoryType__ || _BuiltInControlValueAccessor);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _BuiltInControlValueAccessor,
    features: [ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BuiltInControlValueAccessor, [{
    type: Directive
  }], null, null);
})();
var NG_VALUE_ACCESSOR = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgValueAccessor" : "");
var CHECKBOX_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CheckboxControlValueAccessor),
  multi: true
};
var CheckboxControlValueAccessor = class _CheckboxControlValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    this.setProperty("checked", value);
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵCheckboxControlValueAccessor_BaseFactory;
    return function CheckboxControlValueAccessor_Factory(__ngFactoryType__) {
      return (ɵCheckboxControlValueAccessor_BaseFactory || (ɵCheckboxControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_CheckboxControlValueAccessor)))(__ngFactoryType__ || _CheckboxControlValueAccessor);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _CheckboxControlValueAccessor,
    selectors: [["input", "type", "checkbox", "formControlName", ""], ["input", "type", "checkbox", "formControl", ""], ["input", "type", "checkbox", "ngModel", ""]],
    hostBindings: function CheckboxControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("change", function CheckboxControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.checked);
        })("blur", function CheckboxControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [ɵɵProvidersFeature([CHECKBOX_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckboxControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=checkbox][formControlName],input[type=checkbox][formControl],input[type=checkbox][ngModel]",
      host: {
        "(change)": "onChange($any($event.target).checked)",
        "(blur)": "onTouched()"
      },
      providers: [CHECKBOX_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var DEFAULT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DefaultValueAccessor),
  multi: true
};
function _isAndroid() {
  const userAgent = getDOM() ? getDOM().getUserAgent() : "";
  return /android (\d+)/.test(userAgent.toLowerCase());
}
var COMPOSITION_BUFFER_MODE = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "CompositionEventMode" : "");
var DefaultValueAccessor = class _DefaultValueAccessor extends BaseControlValueAccessor {
  _compositionMode;
  _composing = false;
  constructor(renderer, elementRef, _compositionMode) {
    super(renderer, elementRef);
    this._compositionMode = _compositionMode;
    if (this._compositionMode == null) {
      this._compositionMode = !_isAndroid();
    }
  }
  writeValue(value) {
    const normalizedValue = value == null ? "" : value;
    this.setProperty("value", normalizedValue);
  }
  _handleInput(value) {
    if (!this._compositionMode || this._compositionMode && !this._composing) {
      this.onChange(value);
    }
  }
  _compositionStart() {
    this._composing = true;
  }
  _compositionEnd(value) {
    this._composing = false;
    this._compositionMode && this.onChange(value);
  }
  static ɵfac = function DefaultValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DefaultValueAccessor)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(COMPOSITION_BUFFER_MODE, 8));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _DefaultValueAccessor,
    selectors: [["input", "formControlName", "", 3, "type", "checkbox"], ["textarea", "formControlName", ""], ["input", "formControl", "", 3, "type", "checkbox"], ["textarea", "formControl", ""], ["input", "ngModel", "", 3, "type", "checkbox"], ["textarea", "ngModel", ""], ["", "ngDefaultControl", ""]],
    hostBindings: function DefaultValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("input", function DefaultValueAccessor_input_HostBindingHandler($event) {
          return ctx._handleInput($event.target.value);
        })("blur", function DefaultValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        })("compositionstart", function DefaultValueAccessor_compositionstart_HostBindingHandler() {
          return ctx._compositionStart();
        })("compositionend", function DefaultValueAccessor_compositionend_HostBindingHandler($event) {
          return ctx._compositionEnd($event.target.value);
        });
      }
    },
    standalone: false,
    features: [ɵɵProvidersFeature([DEFAULT_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DefaultValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]",
      host: {
        "(input)": "_handleInput($any($event.target).value)",
        "(blur)": "onTouched()",
        "(compositionstart)": "_compositionStart()",
        "(compositionend)": "_compositionEnd($any($event.target).value)"
      },
      providers: [DEFAULT_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [COMPOSITION_BUFFER_MODE]
    }]
  }], null);
})();
function isEmptyInputValue(value) {
  return value == null || lengthOrSize(value) === 0;
}
function lengthOrSize(value) {
  if (value == null) {
    return null;
  } else if (Array.isArray(value) || typeof value === "string") {
    return value.length;
  } else if (value instanceof Set) {
    return value.size;
  }
  return null;
}
var NG_VALIDATORS = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgValidators" : "");
var NG_ASYNC_VALIDATORS = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgAsyncValidators" : "");
var EMAIL_REGEXP = /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
function minValidator(min) {
  return (control) => {
    if (control.value == null || min == null) {
      return null;
    }
    const value = parseFloat(control.value);
    return !isNaN(value) && value < min ? {
      "min": {
        "min": min,
        "actual": control.value
      }
    } : null;
  };
}
function maxValidator(max) {
  return (control) => {
    if (control.value == null || max == null) {
      return null;
    }
    const value = parseFloat(control.value);
    return !isNaN(value) && value > max ? {
      "max": {
        "max": max,
        "actual": control.value
      }
    } : null;
  };
}
function requiredValidator(control) {
  return isEmptyInputValue(control.value) ? {
    "required": true
  } : null;
}
function requiredTrueValidator(control) {
  return control.value === true ? null : {
    "required": true
  };
}
function emailValidator(control) {
  if (isEmptyInputValue(control.value)) {
    return null;
  }
  return EMAIL_REGEXP.test(control.value) ? null : {
    "email": true
  };
}
function minLengthValidator(minLength) {
  return (control) => {
    const length = control.value?.length ?? lengthOrSize(control.value);
    if (length === null || length === 0) {
      return null;
    }
    return length < minLength ? {
      "minlength": {
        "requiredLength": minLength,
        "actualLength": length
      }
    } : null;
  };
}
function maxLengthValidator(maxLength) {
  return (control) => {
    const length = control.value?.length ?? lengthOrSize(control.value);
    if (length !== null && length > maxLength) {
      return {
        "maxlength": {
          "requiredLength": maxLength,
          "actualLength": length
        }
      };
    }
    return null;
  };
}
function patternValidator(pattern) {
  if (!pattern) return nullValidator;
  let regex;
  let regexStr;
  if (typeof pattern === "string") {
    regexStr = "";
    if (pattern.charAt(0) !== "^") regexStr += "^";
    regexStr += pattern;
    if (pattern.charAt(pattern.length - 1) !== "$") regexStr += "$";
    regex = new RegExp(regexStr);
  } else {
    regexStr = pattern.toString();
    regex = pattern;
  }
  return (control) => {
    if (isEmptyInputValue(control.value)) {
      return null;
    }
    const value = control.value;
    return regex.test(value) ? null : {
      "pattern": {
        "requiredPattern": regexStr,
        "actualValue": value
      }
    };
  };
}
function nullValidator(control) {
  return null;
}
function isPresent(o) {
  return o != null;
}
function toObservable(value) {
  const obs = isPromise(value) ? from(value) : value;
  if ((typeof ngDevMode === "undefined" || ngDevMode) && !isSubscribable(obs)) {
    let errorMessage = `Expected async validator to return Promise or Observable.`;
    if (typeof value === "object") {
      errorMessage += " Are you using a synchronous validator where an async validator is expected?";
    }
    throw new RuntimeError(-1101, errorMessage);
  }
  return obs;
}
function mergeErrors(arrayOfErrors) {
  let res = {};
  arrayOfErrors.forEach((errors) => {
    res = errors != null ? __spreadValues(__spreadValues({}, res), errors) : res;
  });
  return Object.keys(res).length === 0 ? null : res;
}
function executeValidators(control, validators) {
  return validators.map((validator) => validator(control));
}
function isValidatorFn(validator) {
  return !validator.validate;
}
function normalizeValidators(validators) {
  return validators.map((validator) => {
    return isValidatorFn(validator) ? validator : (c) => validator.validate(c);
  });
}
function compose(validators) {
  if (!validators) return null;
  const presentValidators = validators.filter(isPresent);
  if (presentValidators.length == 0) return null;
  return function(control) {
    return mergeErrors(executeValidators(control, presentValidators));
  };
}
function composeValidators(validators) {
  return validators != null ? compose(normalizeValidators(validators)) : null;
}
function composeAsync(validators) {
  if (!validators) return null;
  const presentValidators = validators.filter(isPresent);
  if (presentValidators.length == 0) return null;
  return function(control) {
    const observables = executeValidators(control, presentValidators).map(toObservable);
    return forkJoin(observables).pipe(map(mergeErrors));
  };
}
function composeAsyncValidators(validators) {
  return validators != null ? composeAsync(normalizeValidators(validators)) : null;
}
function mergeValidators(controlValidators, dirValidator) {
  if (controlValidators === null) return [dirValidator];
  return Array.isArray(controlValidators) ? [...controlValidators, dirValidator] : [controlValidators, dirValidator];
}
function getControlValidators(control) {
  return control._rawValidators;
}
function getControlAsyncValidators(control) {
  return control._rawAsyncValidators;
}
function makeValidatorsArray(validators) {
  if (!validators) return [];
  return Array.isArray(validators) ? validators : [validators];
}
function hasValidator(validators, validator) {
  return Array.isArray(validators) ? validators.includes(validator) : validators === validator;
}
function addValidators(validators, currentValidators) {
  const current = makeValidatorsArray(currentValidators);
  const validatorsToAdd = makeValidatorsArray(validators);
  validatorsToAdd.forEach((v) => {
    if (!hasValidator(current, v)) {
      current.push(v);
    }
  });
  return current;
}
function removeValidators(validators, currentValidators) {
  return makeValidatorsArray(currentValidators).filter((v) => !hasValidator(validators, v));
}
var AbstractControlDirective = class {
  get value() {
    return this.control ? this.control.value : null;
  }
  get valid() {
    return this.control ? this.control.valid : null;
  }
  get invalid() {
    return this.control ? this.control.invalid : null;
  }
  get pending() {
    return this.control ? this.control.pending : null;
  }
  get disabled() {
    return this.control ? this.control.disabled : null;
  }
  get enabled() {
    return this.control ? this.control.enabled : null;
  }
  get errors() {
    return this.control ? this.control.errors : null;
  }
  get pristine() {
    return this.control ? this.control.pristine : null;
  }
  get dirty() {
    return this.control ? this.control.dirty : null;
  }
  get touched() {
    return this.control ? this.control.touched : null;
  }
  get status() {
    return this.control ? this.control.status : null;
  }
  get untouched() {
    return this.control ? this.control.untouched : null;
  }
  get statusChanges() {
    return this.control ? this.control.statusChanges : null;
  }
  get valueChanges() {
    return this.control ? this.control.valueChanges : null;
  }
  get path() {
    return null;
  }
  _composedValidatorFn;
  _composedAsyncValidatorFn;
  _rawValidators = [];
  _rawAsyncValidators = [];
  _setValidators(validators) {
    this._rawValidators = validators || [];
    this._composedValidatorFn = composeValidators(this._rawValidators);
  }
  _setAsyncValidators(validators) {
    this._rawAsyncValidators = validators || [];
    this._composedAsyncValidatorFn = composeAsyncValidators(this._rawAsyncValidators);
  }
  get validator() {
    return this._composedValidatorFn || null;
  }
  get asyncValidator() {
    return this._composedAsyncValidatorFn || null;
  }
  _onDestroyCallbacks = [];
  _registerOnDestroy(fn) {
    this._onDestroyCallbacks.push(fn);
  }
  _invokeOnDestroyCallbacks() {
    this._onDestroyCallbacks.forEach((fn) => fn());
    this._onDestroyCallbacks = [];
  }
  reset(value = void 0) {
    this.control?.reset(value);
  }
  hasError(errorCode, path) {
    return this.control ? this.control.hasError(errorCode, path) : false;
  }
  getError(errorCode, path) {
    return this.control ? this.control.getError(errorCode, path) : null;
  }
};
var ControlContainer = class extends AbstractControlDirective {
  name;
  get formDirective() {
    return null;
  }
  get path() {
    return null;
  }
};
var NgControl = class extends AbstractControlDirective {
  _parent = null;
  name = null;
  valueAccessor = null;
};
var AbstractControlStatus = class {
  _cd;
  constructor(cd) {
    this._cd = cd;
  }
  get isTouched() {
    this._cd?.control?._touched?.();
    return !!this._cd?.control?.touched;
  }
  get isUntouched() {
    return !!this._cd?.control?.untouched;
  }
  get isPristine() {
    this._cd?.control?._pristine?.();
    return !!this._cd?.control?.pristine;
  }
  get isDirty() {
    return !!this._cd?.control?.dirty;
  }
  get isValid() {
    this._cd?.control?._status?.();
    return !!this._cd?.control?.valid;
  }
  get isInvalid() {
    return !!this._cd?.control?.invalid;
  }
  get isPending() {
    return !!this._cd?.control?.pending;
  }
  get isSubmitted() {
    this._cd?._submitted?.();
    return !!this._cd?.submitted;
  }
};
var ngControlStatusHost = {
  "[class.ng-untouched]": "isUntouched",
  "[class.ng-touched]": "isTouched",
  "[class.ng-pristine]": "isPristine",
  "[class.ng-dirty]": "isDirty",
  "[class.ng-valid]": "isValid",
  "[class.ng-invalid]": "isInvalid",
  "[class.ng-pending]": "isPending"
};
var NgControlStatus = class _NgControlStatus extends AbstractControlStatus {
  constructor(cd) {
    super(cd);
  }
  static ɵfac = function NgControlStatus_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgControlStatus)(ɵɵdirectiveInject(NgControl, 2));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _NgControlStatus,
    selectors: [["", "formControlName", ""], ["", "ngModel", ""], ["", "formControl", ""]],
    hostVars: 14,
    hostBindings: function NgControlStatus_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵclassProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending);
      }
    },
    standalone: false,
    features: [ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgControlStatus, [{
    type: Directive,
    args: [{
      selector: "[formControlName],[ngModel],[formControl]",
      host: ngControlStatusHost,
      standalone: false
    }]
  }], () => [{
    type: NgControl,
    decorators: [{
      type: Self
    }]
  }], null);
})();
var NgControlStatusGroup = class _NgControlStatusGroup extends AbstractControlStatus {
  constructor(cd) {
    super(cd);
  }
  static ɵfac = function NgControlStatusGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgControlStatusGroup)(ɵɵdirectiveInject(ControlContainer, 10));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _NgControlStatusGroup,
    selectors: [["", "formGroupName", ""], ["", "formArrayName", ""], ["", "ngModelGroup", ""], ["", "formGroup", ""], ["", "formArray", ""], ["form", 3, "ngNoForm", ""], ["", "ngForm", ""]],
    hostVars: 16,
    hostBindings: function NgControlStatusGroup_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵclassProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending)("ng-submitted", ctx.isSubmitted);
      }
    },
    standalone: false,
    features: [ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgControlStatusGroup, [{
    type: Directive,
    args: [{
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]",
      host: __spreadProps(__spreadValues({}, ngControlStatusHost), {
        "[class.ng-submitted]": "isSubmitted"
      }),
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }]
  }], null);
})();
var formControlNameExample = `
  <div [formGroup]="myGroup">
    <input formControlName="firstName">
  </div>

  In your class:

  this.myGroup = new FormGroup({
      firstName: new FormControl()
  });`;
var formGroupNameExample = `
  <div [formGroup]="myGroup">
      <div formGroupName="person">
        <input formControlName="firstName">
      </div>
  </div>

  In your class:

  this.myGroup = new FormGroup({
      person: new FormGroup({ firstName: new FormControl() })
  });`;
var formArrayNameExample = `
  <div [formGroup]="myGroup">
    <div formArrayName="cities">
      <div *ngFor="let city of cityArray.controls; index as i">
        <input [formControlName]="i">
      </div>
    </div>
  </div>

  In your class:

  this.cityArray = new FormArray([new FormControl('SF')]);
  this.myGroup = new FormGroup({
    cities: this.cityArray
  });`;
var ngModelGroupExample = `
  <form>
      <div ngModelGroup="person">
        <input [(ngModel)]="person.name" name="firstName">
      </div>
  </form>`;
var ngModelWithFormGroupExample = `
  <div [formGroup]="myGroup">
      <input formControlName="firstName">
      <input [(ngModel)]="showMoreControls" [ngModelOptions]="{standalone: true}">
  </div>
`;
var VERSION = new Version("21.2.12");
function controlParentException(nameOrIndex) {
  return new RuntimeError(1050, `formControlName must be used with a parent formGroup or formArray directive. You'll want to add a formGroup/formArray
      directive and pass it an existing FormGroup/FormArray instance (you can create one in your class).

      ${describeFormControl(nameOrIndex)}

    Example:

    ${formControlNameExample}`);
}
function describeFormControl(nameOrIndex) {
  if (nameOrIndex == null || nameOrIndex === "") {
    return "";
  }
  const valueType = typeof nameOrIndex === "string" ? "name" : "index";
  return `Affected Form Control ${valueType}: "${nameOrIndex}"`;
}
function ngModelGroupException() {
  return new RuntimeError(1051, `formControlName cannot be used with an ngModelGroup parent. It is only compatible with parents
      that also have a "form" prefix: formGroupName, formArrayName, or formGroup.

      Option 1:  Update the parent to be formGroupName (reactive form strategy)

      ${formGroupNameExample}

      Option 2: Use ngModel instead of formControlName (template-driven strategy)

      ${ngModelGroupExample}`);
}
function missingFormException() {
  return new RuntimeError(1052, `formGroup expects a FormGroup instance. Please pass one in.

      Example:

      ${formControlNameExample}`);
}
function groupParentException() {
  return new RuntimeError(1053, `formGroupName must be used with a parent formGroup directive.  You'll want to add a formGroup
    directive and pass it an existing FormGroup instance (you can create one in your class).

    Example:

    ${formGroupNameExample}`);
}
function arrayParentException() {
  return new RuntimeError(1054, `formArrayName must be used with a parent formGroup directive.  You'll want to add a formGroup
      directive and pass it an existing FormGroup instance (you can create one in your class).

      Example:

      ${formArrayNameExample}`);
}
var disabledAttrWarning = `
  It looks like you're using the disabled attribute with a reactive form directive. If you set disabled to true
  when you set up this control in your component class, the disabled attribute will actually be set in the DOM for
  you. We recommend using this approach to avoid 'changed after checked' errors.

  Example:
  // Specify the \`disabled\` property at control creation time:
  form = new FormGroup({
    first: new FormControl({value: 'Nancy', disabled: true}, Validators.required),
    last: new FormControl('Drew', Validators.required)
  });

  // Controls can also be enabled/disabled after creation:
  form.get('first')?.enable();
  form.get('last')?.disable();
`;
var asyncValidatorsDroppedWithOptsWarning = `
  It looks like you're constructing using a FormControl with both an options argument and an
  async validators argument. Mixing these arguments will cause your async validators to be dropped.
  You should either put all your validators in the options object, or in separate validators
  arguments. For example:

  // Using validators arguments
  fc = new FormControl(42, Validators.required, myAsyncValidator);

  // Using AbstractControlOptions
  fc = new FormControl(42, {validators: Validators.required, asyncValidators: myAV});

  // Do NOT mix them: async validators will be dropped!
  fc = new FormControl(42, {validators: Validators.required}, /* Oops! */ myAsyncValidator);
`;
function ngModelWarning(directiveName) {
  const versionSubDomain = VERSION.major !== "0" ? `v${VERSION.major}.` : "";
  return `
  It looks like you're using ngModel on the same form field as ${directiveName}.
  Support for using the ngModel input property and ngModelChange event with
  reactive form directives has been deprecated in Angular v6 and will be removed
  in a future version of Angular.

  For more information on this, see our API docs here:
  https://${versionSubDomain}angular.dev/api/forms/${directiveName === "formControl" ? "FormControlDirective" : "FormControlName"}
  `;
}
function describeKey(isFormGroup, key) {
  return isFormGroup ? `with name: '${key}'` : `at index: ${key}`;
}
function noControlsError(isFormGroup) {
  return `
    There are no form controls registered with this ${isFormGroup ? "group" : "array"} yet. If you're using ngModel,
    you may want to check next tick (e.g. use setTimeout).
  `;
}
function missingControlError(isFormGroup, key) {
  return `Cannot find form control ${describeKey(isFormGroup, key)}`;
}
function missingControlValueError(isFormGroup, key) {
  return `Must supply a value for form control ${describeKey(isFormGroup, key)}`;
}
var VALID = "VALID";
var INVALID = "INVALID";
var PENDING = "PENDING";
var DISABLED = "DISABLED";
var ControlEvent = class {
};
var ValueChangeEvent = class extends ControlEvent {
  value;
  source;
  constructor(value, source) {
    super();
    this.value = value;
    this.source = source;
  }
};
var PristineChangeEvent = class extends ControlEvent {
  pristine;
  source;
  constructor(pristine, source) {
    super();
    this.pristine = pristine;
    this.source = source;
  }
};
var TouchedChangeEvent = class extends ControlEvent {
  touched;
  source;
  constructor(touched, source) {
    super();
    this.touched = touched;
    this.source = source;
  }
};
var StatusChangeEvent = class extends ControlEvent {
  status;
  source;
  constructor(status, source) {
    super();
    this.status = status;
    this.source = source;
  }
};
var FormSubmittedEvent = class extends ControlEvent {
  source;
  constructor(source) {
    super();
    this.source = source;
  }
};
var FormResetEvent = class extends ControlEvent {
  source;
  constructor(source) {
    super();
    this.source = source;
  }
};
function pickValidators(validatorOrOpts) {
  return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.validators : validatorOrOpts) || null;
}
function coerceToValidator(validator) {
  return Array.isArray(validator) ? composeValidators(validator) : validator || null;
}
function pickAsyncValidators(asyncValidator, validatorOrOpts) {
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    if (isOptionsObj(validatorOrOpts) && asyncValidator) {
      console.warn(asyncValidatorsDroppedWithOptsWarning);
    }
  }
  return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.asyncValidators : asyncValidator) || null;
}
function coerceToAsyncValidator(asyncValidator) {
  return Array.isArray(asyncValidator) ? composeAsyncValidators(asyncValidator) : asyncValidator || null;
}
function isOptionsObj(validatorOrOpts) {
  return validatorOrOpts != null && !Array.isArray(validatorOrOpts) && typeof validatorOrOpts === "object";
}
function assertControlPresent(parent, isGroup, key) {
  const controls = parent.controls;
  const collection = isGroup ? Object.keys(controls) : controls;
  if (!collection.length) {
    throw new RuntimeError(1e3, typeof ngDevMode === "undefined" || ngDevMode ? noControlsError(isGroup) : "");
  }
  if (!controls[key]) {
    throw new RuntimeError(1001, typeof ngDevMode === "undefined" || ngDevMode ? missingControlError(isGroup, key) : "");
  }
}
function assertAllValuesPresent(control, isGroup, value) {
  control._forEachChild((_, key) => {
    if (value[key] === void 0) {
      throw new RuntimeError(-1002, typeof ngDevMode === "undefined" || ngDevMode ? missingControlValueError(isGroup, key) : "");
    }
  });
}
var AbstractControl = class {
  _pendingDirty = false;
  _hasOwnPendingAsyncValidator = null;
  _pendingTouched = false;
  _onCollectionChange = () => {
  };
  _updateOn;
  _parent = null;
  _asyncValidationSubscription;
  _composedValidatorFn;
  _composedAsyncValidatorFn;
  _rawValidators;
  _rawAsyncValidators;
  value;
  constructor(validators, asyncValidators) {
    this._assignValidators(validators);
    this._assignAsyncValidators(asyncValidators);
  }
  get validator() {
    return this._composedValidatorFn;
  }
  set validator(validatorFn) {
    this._rawValidators = this._composedValidatorFn = validatorFn;
  }
  get asyncValidator() {
    return this._composedAsyncValidatorFn;
  }
  set asyncValidator(asyncValidatorFn) {
    this._rawAsyncValidators = this._composedAsyncValidatorFn = asyncValidatorFn;
  }
  get parent() {
    return this._parent;
  }
  get status() {
    return untracked(this.statusReactive);
  }
  set status(v) {
    untracked(() => this.statusReactive.set(v));
  }
  _status = computed(() => this.statusReactive(), ...ngDevMode ? [{
    debugName: "_status"
  }] : []);
  statusReactive = signal(void 0, ...ngDevMode ? [{
    debugName: "statusReactive"
  }] : []);
  get valid() {
    return this.status === VALID;
  }
  get invalid() {
    return this.status === INVALID;
  }
  get pending() {
    return this.status === PENDING;
  }
  get disabled() {
    return this.status === DISABLED;
  }
  get enabled() {
    return this.status !== DISABLED;
  }
  errors;
  get pristine() {
    return untracked(this.pristineReactive);
  }
  set pristine(v) {
    untracked(() => this.pristineReactive.set(v));
  }
  _pristine = computed(() => this.pristineReactive(), ...ngDevMode ? [{
    debugName: "_pristine"
  }] : []);
  pristineReactive = signal(true, ...ngDevMode ? [{
    debugName: "pristineReactive"
  }] : []);
  get dirty() {
    return !this.pristine;
  }
  get touched() {
    return untracked(this.touchedReactive);
  }
  set touched(v) {
    untracked(() => this.touchedReactive.set(v));
  }
  _touched = computed(() => this.touchedReactive(), ...ngDevMode ? [{
    debugName: "_touched"
  }] : []);
  touchedReactive = signal(false, ...ngDevMode ? [{
    debugName: "touchedReactive"
  }] : []);
  get untouched() {
    return !this.touched;
  }
  _events = new Subject();
  events = this._events.asObservable();
  valueChanges;
  statusChanges;
  get updateOn() {
    return this._updateOn ? this._updateOn : this.parent ? this.parent.updateOn : "change";
  }
  setValidators(validators) {
    this._assignValidators(validators);
  }
  setAsyncValidators(validators) {
    this._assignAsyncValidators(validators);
  }
  addValidators(validators) {
    this.setValidators(addValidators(validators, this._rawValidators));
  }
  addAsyncValidators(validators) {
    this.setAsyncValidators(addValidators(validators, this._rawAsyncValidators));
  }
  removeValidators(validators) {
    this.setValidators(removeValidators(validators, this._rawValidators));
  }
  removeAsyncValidators(validators) {
    this.setAsyncValidators(removeValidators(validators, this._rawAsyncValidators));
  }
  hasValidator(validator) {
    return hasValidator(this._rawValidators, validator);
  }
  hasAsyncValidator(validator) {
    return hasValidator(this._rawAsyncValidators, validator);
  }
  clearValidators() {
    this.validator = null;
  }
  clearAsyncValidators() {
    this.asyncValidator = null;
  }
  markAsTouched(opts = {}) {
    const changed = this.touched === false;
    this.touched = true;
    const sourceControl = opts.sourceControl ?? this;
    if (!opts.onlySelf) {
      this._parent?.markAsTouched(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new TouchedChangeEvent(true, sourceControl));
    }
  }
  markAllAsDirty(opts = {}) {
    this.markAsDirty({
      onlySelf: true,
      emitEvent: opts.emitEvent,
      sourceControl: this
    });
    this._forEachChild((control) => control.markAllAsDirty(opts));
  }
  markAllAsTouched(opts = {}) {
    this.markAsTouched({
      onlySelf: true,
      emitEvent: opts.emitEvent,
      sourceControl: this
    });
    this._forEachChild((control) => control.markAllAsTouched(opts));
  }
  markAsUntouched(opts = {}) {
    const changed = this.touched === true;
    this.touched = false;
    this._pendingTouched = false;
    const sourceControl = opts.sourceControl ?? this;
    this._forEachChild((control) => {
      control.markAsUntouched({
        onlySelf: true,
        emitEvent: opts.emitEvent,
        sourceControl
      });
    });
    if (!opts.onlySelf) {
      this._parent?._updateTouched(opts, sourceControl);
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new TouchedChangeEvent(false, sourceControl));
    }
  }
  markAsDirty(opts = {}) {
    const changed = this.pristine === true;
    this.pristine = false;
    const sourceControl = opts.sourceControl ?? this;
    if (!opts.onlySelf) {
      this._parent?.markAsDirty(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new PristineChangeEvent(false, sourceControl));
    }
  }
  markAsPristine(opts = {}) {
    const changed = this.pristine === false;
    this.pristine = true;
    this._pendingDirty = false;
    const sourceControl = opts.sourceControl ?? this;
    this._forEachChild((control) => {
      control.markAsPristine({
        onlySelf: true,
        emitEvent: opts.emitEvent
      });
    });
    if (!opts.onlySelf) {
      this._parent?._updatePristine(opts, sourceControl);
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new PristineChangeEvent(true, sourceControl));
    }
  }
  markAsPending(opts = {}) {
    this.status = PENDING;
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.statusChanges.emit(this.status);
    }
    if (!opts.onlySelf) {
      this._parent?.markAsPending(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
  }
  disable(opts = {}) {
    const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
    this.status = DISABLED;
    this.errors = null;
    this._forEachChild((control) => {
      control.disable(__spreadProps(__spreadValues({}, opts), {
        onlySelf: true
      }));
    });
    this._updateValue();
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new ValueChangeEvent(this.value, sourceControl));
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.valueChanges.emit(this.value);
      this.statusChanges.emit(this.status);
    }
    this._updateAncestors(__spreadProps(__spreadValues({}, opts), {
      skipPristineCheck
    }), this);
    this._onDisabledChange.forEach((changeFn) => changeFn(true));
  }
  enable(opts = {}) {
    const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
    this.status = VALID;
    this._forEachChild((control) => {
      control.enable(__spreadProps(__spreadValues({}, opts), {
        onlySelf: true
      }));
    });
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: opts.emitEvent
    });
    this._updateAncestors(__spreadProps(__spreadValues({}, opts), {
      skipPristineCheck
    }), this);
    this._onDisabledChange.forEach((changeFn) => changeFn(false));
  }
  _updateAncestors(opts, sourceControl) {
    if (!opts.onlySelf) {
      this._parent?.updateValueAndValidity(opts);
      if (!opts.skipPristineCheck) {
        this._parent?._updatePristine({}, sourceControl);
      }
      this._parent?._updateTouched({}, sourceControl);
    }
  }
  setParent(parent) {
    this._parent = parent;
  }
  getRawValue() {
    return this.value;
  }
  updateValueAndValidity(opts = {}) {
    this._setInitialStatus();
    this._updateValue();
    if (this.enabled) {
      const shouldHaveEmitted = this._cancelExistingSubscription();
      this.errors = this._runValidator();
      this.status = this._calculateStatus();
      if (this.status === VALID || this.status === PENDING) {
        this._runAsyncValidator(shouldHaveEmitted, opts.emitEvent);
      }
    }
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new ValueChangeEvent(this.value, sourceControl));
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.valueChanges.emit(this.value);
      this.statusChanges.emit(this.status);
    }
    if (!opts.onlySelf) {
      this._parent?.updateValueAndValidity(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
  }
  _updateTreeValidity(opts = {
    emitEvent: true
  }) {
    this._forEachChild((ctrl) => ctrl._updateTreeValidity(opts));
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: opts.emitEvent
    });
  }
  _setInitialStatus() {
    this.status = this._allControlsDisabled() ? DISABLED : VALID;
  }
  _runValidator() {
    return this.validator ? this.validator(this) : null;
  }
  _runAsyncValidator(shouldHaveEmitted, emitEvent) {
    if (this.asyncValidator) {
      this.status = PENDING;
      this._hasOwnPendingAsyncValidator = {
        emitEvent: emitEvent !== false,
        shouldHaveEmitted: shouldHaveEmitted !== false
      };
      const obs = toObservable(this.asyncValidator(this));
      this._asyncValidationSubscription = obs.subscribe((errors) => {
        this._hasOwnPendingAsyncValidator = null;
        this.setErrors(errors, {
          emitEvent,
          shouldHaveEmitted
        });
      });
    }
  }
  _cancelExistingSubscription() {
    if (this._asyncValidationSubscription) {
      this._asyncValidationSubscription.unsubscribe();
      const shouldHaveEmitted = (this._hasOwnPendingAsyncValidator?.emitEvent || this._hasOwnPendingAsyncValidator?.shouldHaveEmitted) ?? false;
      this._hasOwnPendingAsyncValidator = null;
      return shouldHaveEmitted;
    }
    return false;
  }
  setErrors(errors, opts = {}) {
    this.errors = errors;
    this._updateControlsErrors(opts.emitEvent !== false, this, opts.shouldHaveEmitted);
  }
  get(path) {
    let currPath = path;
    if (currPath == null) return null;
    if (!Array.isArray(currPath)) currPath = currPath.split(".");
    if (currPath.length === 0) return null;
    return currPath.reduce((control, name) => control && control._find(name), this);
  }
  getError(errorCode, path) {
    const control = path ? this.get(path) : this;
    return control?.errors ? control.errors[errorCode] : null;
  }
  hasError(errorCode, path) {
    return !!this.getError(errorCode, path);
  }
  get root() {
    let x = this;
    while (x._parent) {
      x = x._parent;
    }
    return x;
  }
  _updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted) {
    this.status = this._calculateStatus();
    if (emitEvent) {
      this.statusChanges.emit(this.status);
    }
    if (emitEvent || shouldHaveEmitted) {
      this._events.next(new StatusChangeEvent(this.status, changedControl));
    }
    if (this._parent) {
      this._parent._updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted);
    }
  }
  _initObservables() {
    this.valueChanges = new EventEmitter();
    this.statusChanges = new EventEmitter();
  }
  _calculateStatus() {
    if (this._allControlsDisabled()) return DISABLED;
    if (this.errors) return INVALID;
    if (this._hasOwnPendingAsyncValidator || this._anyControlsHaveStatus(PENDING)) return PENDING;
    if (this._anyControlsHaveStatus(INVALID)) return INVALID;
    return VALID;
  }
  _anyControlsHaveStatus(status) {
    return this._anyControls((control) => control.status === status);
  }
  _anyControlsDirty() {
    return this._anyControls((control) => control.dirty);
  }
  _anyControlsTouched() {
    return this._anyControls((control) => control.touched);
  }
  _updatePristine(opts, changedControl) {
    const newPristine = !this._anyControlsDirty();
    const changed = this.pristine !== newPristine;
    this.pristine = newPristine;
    if (!opts.onlySelf) {
      this._parent?._updatePristine(opts, changedControl);
    }
    if (changed) {
      this._events.next(new PristineChangeEvent(this.pristine, changedControl));
    }
  }
  _updateTouched(opts = {}, changedControl) {
    this.touched = this._anyControlsTouched();
    this._events.next(new TouchedChangeEvent(this.touched, changedControl));
    if (!opts.onlySelf) {
      this._parent?._updateTouched(opts, changedControl);
    }
  }
  _onDisabledChange = [];
  _registerOnCollectionChange(fn) {
    this._onCollectionChange = fn;
  }
  _setUpdateStrategy(opts) {
    if (isOptionsObj(opts) && opts.updateOn != null) {
      this._updateOn = opts.updateOn;
    }
  }
  _parentMarkedDirty(onlySelf) {
    return !onlySelf && !!this._parent?.dirty && !this._parent._anyControlsDirty();
  }
  _find(name) {
    return null;
  }
  _assignValidators(validators) {
    this._rawValidators = Array.isArray(validators) ? validators.slice() : validators;
    this._composedValidatorFn = coerceToValidator(this._rawValidators);
  }
  _assignAsyncValidators(validators) {
    this._rawAsyncValidators = Array.isArray(validators) ? validators.slice() : validators;
    this._composedAsyncValidatorFn = coerceToAsyncValidator(this._rawAsyncValidators);
  }
};
var FormGroup = class extends AbstractControl {
  constructor(controls, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    (typeof ngDevMode === "undefined" || ngDevMode) && validateFormGroupControls(controls);
    this.controls = controls;
    this._initObservables();
    this._setUpdateStrategy(validatorOrOpts);
    this._setUpControls();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
  }
  controls;
  registerControl(name, control) {
    if (this.controls[name]) return this.controls[name];
    this.controls[name] = control;
    control.setParent(this);
    control._registerOnCollectionChange(this._onCollectionChange);
    return control;
  }
  addControl(name, control, options = {}) {
    this.registerControl(name, control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  removeControl(name, options = {}) {
    if (this.controls[name]) this.controls[name]._registerOnCollectionChange(() => {
    });
    delete this.controls[name];
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  setControl(name, control, options = {}) {
    if (this.controls[name]) this.controls[name]._registerOnCollectionChange(() => {
    });
    delete this.controls[name];
    if (control) this.registerControl(name, control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  contains(controlName) {
    return this.controls.hasOwnProperty(controlName) && this.controls[controlName].enabled;
  }
  setValue(value, options = {}) {
    assertAllValuesPresent(this, true, value);
    Object.keys(value).forEach((name) => {
      assertControlPresent(this, true, name);
      this.controls[name].setValue(value[name], {
        onlySelf: true,
        emitEvent: options.emitEvent
      });
    });
    this.updateValueAndValidity(options);
  }
  patchValue(value, options = {}) {
    if (value == null) return;
    Object.keys(value).forEach((name) => {
      const control = this.controls[name];
      if (control) {
        control.patchValue(value[name], {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      }
    });
    this.updateValueAndValidity(options);
  }
  reset(value = {}, options = {}) {
    this._forEachChild((control, name) => {
      control.reset(value ? value[name] : null, __spreadProps(__spreadValues({}, options), {
        onlySelf: true
      }));
    });
    this._updatePristine(options, this);
    this._updateTouched(options, this);
    this.updateValueAndValidity(options);
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  getRawValue() {
    return this._reduceChildren({}, (acc, control, name) => {
      acc[name] = control.getRawValue();
      return acc;
    });
  }
  _syncPendingControls() {
    let subtreeUpdated = this._reduceChildren(false, (updated, child) => {
      return child._syncPendingControls() ? true : updated;
    });
    if (subtreeUpdated) this.updateValueAndValidity({
      onlySelf: true
    });
    return subtreeUpdated;
  }
  _forEachChild(cb) {
    Object.keys(this.controls).forEach((key) => {
      const control = this.controls[key];
      control && cb(control, key);
    });
  }
  _setUpControls() {
    this._forEachChild((control) => {
      control.setParent(this);
      control._registerOnCollectionChange(this._onCollectionChange);
    });
  }
  _updateValue() {
    this.value = this._reduceValue();
  }
  _anyControls(condition) {
    for (const [controlName, control] of Object.entries(this.controls)) {
      if (this.contains(controlName) && condition(control)) {
        return true;
      }
    }
    return false;
  }
  _reduceValue() {
    let acc = {};
    return this._reduceChildren(acc, (acc2, control, name) => {
      if (control.enabled || this.disabled) {
        acc2[name] = control.value;
      }
      return acc2;
    });
  }
  _reduceChildren(initValue, fn) {
    let res = initValue;
    this._forEachChild((control, name) => {
      res = fn(res, control, name);
    });
    return res;
  }
  _allControlsDisabled() {
    for (const controlName of Object.keys(this.controls)) {
      if (this.controls[controlName].enabled) {
        return false;
      }
    }
    return Object.keys(this.controls).length > 0 || this.disabled;
  }
  _find(name) {
    return this.controls.hasOwnProperty(name) ? this.controls[name] : null;
  }
};
function validateFormGroupControls(controls) {
  const invalidKeys = Object.keys(controls).filter((key) => key.includes("."));
  if (invalidKeys.length > 0) {
    console.warn(`FormGroup keys cannot include \`.\`, please replace the keys for: ${invalidKeys.join(",")}.`);
  }
}
var FormRecord = class extends FormGroup {
};
var CALL_SET_DISABLED_STATE = new InjectionToken(typeof ngDevMode === "undefined" || ngDevMode ? "CallSetDisabledState" : "", {
  factory: () => setDisabledStateDefault
});
var setDisabledStateDefault = "always";
function controlPath(name, parent) {
  return [...parent.path, name];
}
function setUpControl(control, dir, callSetDisabledState = setDisabledStateDefault) {
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    if (!control) _throwError(dir, "Cannot find control with");
    if (!dir.valueAccessor) _throwMissingValueAccessorError(dir);
  }
  setUpValidators(control, dir);
  dir.valueAccessor.writeValue(control.value);
  if (control.disabled || callSetDisabledState === "always") {
    dir.valueAccessor.setDisabledState?.(control.disabled);
  }
  setUpViewChangePipeline(control, dir);
  setUpModelChangePipeline(control, dir);
  setUpBlurPipeline(control, dir);
  setUpDisabledChangeHandler(control, dir);
}
function cleanUpControl(control, dir, validateControlPresenceOnChange = true) {
  const noop = () => {
    if (validateControlPresenceOnChange && (typeof ngDevMode === "undefined" || ngDevMode)) {
      _noControlError(dir);
    }
  };
  dir?.valueAccessor?.registerOnChange(noop);
  dir?.valueAccessor?.registerOnTouched(noop);
  cleanUpValidators(control, dir);
  if (control) {
    dir._invokeOnDestroyCallbacks();
    control._registerOnCollectionChange(() => {
    });
  }
}
function registerOnValidatorChange(validators, onChange) {
  validators.forEach((validator) => {
    if (validator.registerOnValidatorChange) validator.registerOnValidatorChange(onChange);
  });
}
function setUpDisabledChangeHandler(control, dir) {
  if (dir.valueAccessor.setDisabledState) {
    const onDisabledChange = (isDisabled) => {
      dir.valueAccessor.setDisabledState(isDisabled);
    };
    control.registerOnDisabledChange(onDisabledChange);
    dir._registerOnDestroy(() => {
      control._unregisterOnDisabledChange(onDisabledChange);
    });
  }
}
function setUpValidators(control, dir) {
  const validators = getControlValidators(control);
  if (dir.validator !== null) {
    control.setValidators(mergeValidators(validators, dir.validator));
  } else if (typeof validators === "function") {
    control.setValidators([validators]);
  }
  const asyncValidators = getControlAsyncValidators(control);
  if (dir.asyncValidator !== null) {
    control.setAsyncValidators(mergeValidators(asyncValidators, dir.asyncValidator));
  } else if (typeof asyncValidators === "function") {
    control.setAsyncValidators([asyncValidators]);
  }
  const onValidatorChange = () => control.updateValueAndValidity();
  registerOnValidatorChange(dir._rawValidators, onValidatorChange);
  registerOnValidatorChange(dir._rawAsyncValidators, onValidatorChange);
}
function cleanUpValidators(control, dir) {
  let isControlUpdated = false;
  if (control !== null) {
    if (dir.validator !== null) {
      const validators = getControlValidators(control);
      if (Array.isArray(validators) && validators.length > 0) {
        const updatedValidators = validators.filter((validator) => validator !== dir.validator);
        if (updatedValidators.length !== validators.length) {
          isControlUpdated = true;
          control.setValidators(updatedValidators);
        }
      }
    }
    if (dir.asyncValidator !== null) {
      const asyncValidators = getControlAsyncValidators(control);
      if (Array.isArray(asyncValidators) && asyncValidators.length > 0) {
        const updatedAsyncValidators = asyncValidators.filter((asyncValidator) => asyncValidator !== dir.asyncValidator);
        if (updatedAsyncValidators.length !== asyncValidators.length) {
          isControlUpdated = true;
          control.setAsyncValidators(updatedAsyncValidators);
        }
      }
    }
  }
  const noop = () => {
  };
  registerOnValidatorChange(dir._rawValidators, noop);
  registerOnValidatorChange(dir._rawAsyncValidators, noop);
  return isControlUpdated;
}
function setUpViewChangePipeline(control, dir) {
  dir.valueAccessor.registerOnChange((newValue) => {
    control._pendingValue = newValue;
    control._pendingChange = true;
    control._pendingDirty = true;
    if (control.updateOn === "change") updateControl(control, dir);
  });
}
function setUpBlurPipeline(control, dir) {
  dir.valueAccessor.registerOnTouched(() => {
    control._pendingTouched = true;
    if (control.updateOn === "blur" && control._pendingChange) updateControl(control, dir);
    if (control.updateOn !== "submit") control.markAsTouched();
  });
}
function updateControl(control, dir) {
  if (control._pendingDirty) control.markAsDirty();
  control.setValue(control._pendingValue, {
    emitModelToViewChange: false
  });
  dir.viewToModelUpdate(control._pendingValue);
  control._pendingChange = false;
}
function setUpModelChangePipeline(control, dir) {
  const onChange = (newValue, emitModelEvent) => {
    dir.valueAccessor.writeValue(newValue);
    if (emitModelEvent) dir.viewToModelUpdate(newValue);
  };
  control.registerOnChange(onChange);
  dir._registerOnDestroy(() => {
    control._unregisterOnChange(onChange);
  });
}
function setUpFormContainer(control, dir) {
  if (control == null && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "Cannot find control with");
  setUpValidators(control, dir);
}
function cleanUpFormContainer(control, dir) {
  return cleanUpValidators(control, dir);
}
function _noControlError(dir) {
  return _throwError(dir, "There is no FormControl instance attached to form control element with");
}
function _throwError(dir, message) {
  const messageEnd = _describeControlLocation(dir);
  throw new Error(`${message} ${messageEnd}`);
}
function _describeControlLocation(dir) {
  const path = dir.path;
  if (path && path.length > 1) return `path: '${path.join(" -> ")}'`;
  if (path?.[0]) return `name: '${path}'`;
  return "unspecified name attribute";
}
function _throwMissingValueAccessorError(dir) {
  const loc = _describeControlLocation(dir);
  throw new RuntimeError(-1203, `No value accessor for form control ${loc}.`);
}
function _throwInvalidValueAccessorError(dir) {
  const loc = _describeControlLocation(dir);
  throw new RuntimeError(1200, `Value accessor was not provided as an array for form control with ${loc}. Check that the \`NG_VALUE_ACCESSOR\` token is configured as a \`multi: true\` provider.`);
}
function isPropertyUpdated(changes, viewModel) {
  if (!changes.hasOwnProperty("model")) return false;
  const change = changes["model"];
  if (change.isFirstChange()) return true;
  return !Object.is(viewModel, change.currentValue);
}
function isBuiltInAccessor(valueAccessor) {
  return Object.getPrototypeOf(valueAccessor.constructor) === BuiltInControlValueAccessor;
}
function syncPendingControls(form, directives) {
  form._syncPendingControls();
  directives.forEach((dir) => {
    const control = dir.control;
    if (control.updateOn === "submit" && control._pendingChange) {
      dir.viewToModelUpdate(control._pendingValue);
      control._pendingChange = false;
    }
  });
}
function selectValueAccessor(dir, valueAccessors) {
  if (!valueAccessors) return null;
  if (!Array.isArray(valueAccessors) && (typeof ngDevMode === "undefined" || ngDevMode)) _throwInvalidValueAccessorError(dir);
  let defaultAccessor = void 0;
  let builtinAccessor = void 0;
  let customAccessor = void 0;
  valueAccessors.forEach((v) => {
    if (v.constructor === DefaultValueAccessor) {
      defaultAccessor = v;
    } else if (isBuiltInAccessor(v)) {
      if (builtinAccessor && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "More than one built-in value accessor matches form control with");
      builtinAccessor = v;
    } else {
      if (customAccessor && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "More than one custom value accessor matches form control with");
      customAccessor = v;
    }
  });
  if (customAccessor) return customAccessor;
  if (builtinAccessor) return builtinAccessor;
  if (defaultAccessor) return defaultAccessor;
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    _throwError(dir, "No valid value accessor for form control with");
  }
  return null;
}
function removeListItem$1(list2, el) {
  const index = list2.indexOf(el);
  if (index > -1) list2.splice(index, 1);
}
function _ngModelWarning(name, type, instance, warningConfig) {
  if (warningConfig === "never") return;
  if ((warningConfig === null || warningConfig === "once") && !type._ngModelWarningSentOnce || warningConfig === "always" && !instance._ngModelWarningSent) {
    console.warn(ngModelWarning(name));
    type._ngModelWarningSentOnce = true;
    instance._ngModelWarningSent = true;
  }
}
var formDirectiveProvider$2 = {
  provide: ControlContainer,
  useExisting: forwardRef(() => NgForm)
};
var resolvedPromise$1 = (() => Promise.resolve())();
var NgForm = class _NgForm extends ControlContainer {
  callSetDisabledState;
  get submitted() {
    return untracked(this.submittedReactive);
  }
  _submitted = computed(() => this.submittedReactive(), ...ngDevMode ? [{
    debugName: "_submitted"
  }] : []);
  submittedReactive = signal(false, ...ngDevMode ? [{
    debugName: "submittedReactive"
  }] : []);
  _directives = /* @__PURE__ */ new Set();
  form;
  ngSubmit = new EventEmitter();
  options;
  constructor(validators, asyncValidators, callSetDisabledState) {
    super();
    this.callSetDisabledState = callSetDisabledState;
    this.form = new FormGroup({}, composeValidators(validators), composeAsyncValidators(asyncValidators));
  }
  ngAfterViewInit() {
    this._setUpdateStrategy();
  }
  get formDirective() {
    return this;
  }
  get control() {
    return this.form;
  }
  get path() {
    return [];
  }
  get controls() {
    return this.form.controls;
  }
  addControl(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      dir.control = container.registerControl(dir.name, dir.control);
      setUpControl(dir.control, dir, this.callSetDisabledState);
      dir.control.updateValueAndValidity({
        emitEvent: false
      });
      this._directives.add(dir);
    });
  }
  getControl(dir) {
    return this.form.get(dir.path);
  }
  removeControl(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      container?.removeControl(dir.name);
      this._directives.delete(dir);
    });
  }
  addFormGroup(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      const group = new FormGroup({});
      setUpFormContainer(group, dir);
      container.registerControl(dir.name, group);
      group.updateValueAndValidity({
        emitEvent: false
      });
    });
  }
  removeFormGroup(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      container?.removeControl?.(dir.name);
    });
  }
  getFormGroup(dir) {
    return this.form.get(dir.path);
  }
  updateModel(dir, value) {
    resolvedPromise$1.then(() => {
      const ctrl = this.form.get(dir.path);
      ctrl.setValue(value);
    });
  }
  setValue(value) {
    this.control.setValue(value);
  }
  onSubmit($event) {
    this.submittedReactive.set(true);
    syncPendingControls(this.form, this._directives);
    this.ngSubmit.emit($event);
    this.form._events.next(new FormSubmittedEvent(this.control));
    return $event?.target?.method === "dialog";
  }
  onReset() {
    this.resetForm();
  }
  resetForm(value = void 0) {
    this.form.reset(value);
    this.submittedReactive.set(false);
  }
  _setUpdateStrategy() {
    if (this.options && this.options.updateOn != null) {
      this.form._updateOn = this.options.updateOn;
    }
  }
  _findContainer(path) {
    path.pop();
    return path.length ? this.form.get(path) : this.form;
  }
  static ɵfac = function NgForm_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgForm)(ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10), ɵɵdirectiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _NgForm,
    selectors: [["form", 3, "ngNoForm", "", 3, "formGroup", "", 3, "formArray", ""], ["ng-form"], ["", "ngForm", ""]],
    hostBindings: function NgForm_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("submit", function NgForm_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function NgForm_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      options: [0, "ngFormOptions", "options"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [ɵɵProvidersFeature([formDirectiveProvider$2]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgForm, [{
    type: Directive,
    args: [{
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      providers: [formDirectiveProvider$2],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      outputs: ["ngSubmit"],
      exportAs: "ngForm",
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], {
    options: [{
      type: Input,
      args: ["ngFormOptions"]
    }]
  });
})();
function removeListItem(list2, el) {
  const index = list2.indexOf(el);
  if (index > -1) list2.splice(index, 1);
}
function isFormControlState(formState) {
  return typeof formState === "object" && formState !== null && Object.keys(formState).length === 2 && "value" in formState && "disabled" in formState;
}
var FormControl = class FormControl2 extends AbstractControl {
  defaultValue = null;
  _onChange = [];
  _pendingValue;
  _pendingChange = false;
  constructor(formState = null, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    this._applyFormState(formState);
    this._setUpdateStrategy(validatorOrOpts);
    this._initObservables();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
    if (isOptionsObj(validatorOrOpts) && (validatorOrOpts.nonNullable || validatorOrOpts.initialValueIsDefault)) {
      if (isFormControlState(formState)) {
        this.defaultValue = formState.value;
      } else {
        this.defaultValue = formState;
      }
    }
  }
  setValue(value, options = {}) {
    this.value = this._pendingValue = value;
    if (this._onChange.length && options.emitModelToViewChange !== false) {
      this._onChange.forEach((changeFn) => changeFn(this.value, options.emitViewToModelChange !== false));
    }
    this.updateValueAndValidity(options);
  }
  patchValue(value, options = {}) {
    this.setValue(value, options);
  }
  reset(formState = this.defaultValue, options = {}) {
    this._applyFormState(formState);
    this.markAsPristine(options);
    this.markAsUntouched(options);
    this.setValue(this.value, options);
    if (options.overwriteDefaultValue) {
      this.defaultValue = this.value;
    }
    this._pendingChange = false;
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  _updateValue() {
  }
  _anyControls(condition) {
    return false;
  }
  _allControlsDisabled() {
    return this.disabled;
  }
  registerOnChange(fn) {
    this._onChange.push(fn);
  }
  _unregisterOnChange(fn) {
    removeListItem(this._onChange, fn);
  }
  registerOnDisabledChange(fn) {
    this._onDisabledChange.push(fn);
  }
  _unregisterOnDisabledChange(fn) {
    removeListItem(this._onDisabledChange, fn);
  }
  _forEachChild(cb) {
  }
  _syncPendingControls() {
    if (this.updateOn === "submit") {
      if (this._pendingDirty) this.markAsDirty();
      if (this._pendingTouched) this.markAsTouched();
      if (this._pendingChange) {
        this.setValue(this._pendingValue, {
          onlySelf: true,
          emitModelToViewChange: false
        });
        return true;
      }
    }
    return false;
  }
  _applyFormState(formState) {
    if (isFormControlState(formState)) {
      this.value = this._pendingValue = formState.value;
      formState.disabled ? this.disable({
        onlySelf: true,
        emitEvent: false
      }) : this.enable({
        onlySelf: true,
        emitEvent: false
      });
    } else {
      this.value = this._pendingValue = formState;
    }
  }
};
var isFormControl = (control) => control instanceof FormControl;
var AbstractFormGroupDirective = class _AbstractFormGroupDirective extends ControlContainer {
  _parent;
  ngOnInit() {
    this._checkParentType();
    this.formDirective.addFormGroup(this);
  }
  ngOnDestroy() {
    this.formDirective?.removeFormGroup(this);
  }
  get control() {
    return this.formDirective.getFormGroup(this);
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  _checkParentType() {
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵAbstractFormGroupDirective_BaseFactory;
    return function AbstractFormGroupDirective_Factory(__ngFactoryType__) {
      return (ɵAbstractFormGroupDirective_BaseFactory || (ɵAbstractFormGroupDirective_BaseFactory = ɵɵgetInheritedFactory(_AbstractFormGroupDirective)))(__ngFactoryType__ || _AbstractFormGroupDirective);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _AbstractFormGroupDirective,
    standalone: false,
    features: [ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractFormGroupDirective, [{
    type: Directive,
    args: [{
      standalone: false
    }]
  }], null, null);
})();
function modelParentException() {
  return new RuntimeError(1350, `
    ngModel cannot be used to register form controls with a parent formGroup directive.  Try using
    formGroup's partner directive "formControlName" instead.  Example:

    ${formControlNameExample}

    Or, if you'd like to avoid registering this form control, indicate that it's standalone in ngModelOptions:

    Example:

    ${ngModelWithFormGroupExample}`);
}
function formGroupNameException() {
  return new RuntimeError(1351, `
    ngModel cannot be used to register form controls with a parent formGroupName or formArrayName directive.

    Option 1: Use formControlName instead of ngModel (reactive strategy):

    ${formGroupNameExample}

    Option 2:  Update ngModel's parent be ngModelGroup (template-driven strategy):

    ${ngModelGroupExample}`);
}
function missingNameException() {
  return new RuntimeError(1352, `If ngModel is used within a form tag, either the name attribute must be set or the form
    control must be defined as 'standalone' in ngModelOptions.

    Example 1: <input [(ngModel)]="person.firstName" name="first">
    Example 2: <input [(ngModel)]="person.firstName" [ngModelOptions]="{standalone: true}">`);
}
function modelGroupParentException() {
  return new RuntimeError(1353, `
    ngModelGroup cannot be used with a parent formGroup directive.

    Option 1: Use formGroupName instead of ngModelGroup (reactive strategy):

    ${formGroupNameExample}

    Option 2:  Use a regular form tag instead of the formGroup directive (template-driven strategy):

    ${ngModelGroupExample}`);
}
var modelGroupProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => NgModelGroup)
};
var NgModelGroup = class _NgModelGroup extends AbstractFormGroupDirective {
  name = "";
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  _checkParentType() {
    if (!(this._parent instanceof _NgModelGroup) && !(this._parent instanceof NgForm) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw modelGroupParentException();
    }
  }
  static ɵfac = function NgModelGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgModelGroup)(ɵɵdirectiveInject(ControlContainer, 5), ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _NgModelGroup,
    selectors: [["", "ngModelGroup", ""]],
    inputs: {
      name: [0, "ngModelGroup", "name"]
    },
    exportAs: ["ngModelGroup"],
    standalone: false,
    features: [ɵɵProvidersFeature([modelGroupProvider]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgModelGroup, [{
    type: Directive,
    args: [{
      selector: "[ngModelGroup]",
      providers: [modelGroupProvider],
      exportAs: "ngModelGroup",
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["ngModelGroup"]
    }]
  });
})();
var formControlBinding$1 = {
  provide: NgControl,
  useExisting: forwardRef(() => NgModel)
};
var resolvedPromise = (() => Promise.resolve())();
var NgModel = class _NgModel extends NgControl {
  _changeDetectorRef;
  callSetDisabledState;
  control = new FormControl();
  static ngAcceptInputType_isDisabled;
  _registered = false;
  viewModel;
  name = "";
  isDisabled;
  model;
  options;
  update = new EventEmitter();
  constructor(parent, validators, asyncValidators, valueAccessors, _changeDetectorRef, callSetDisabledState) {
    super();
    this._changeDetectorRef = _changeDetectorRef;
    this.callSetDisabledState = callSetDisabledState;
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
    this.valueAccessor = selectValueAccessor(this, valueAccessors);
  }
  ngOnChanges(changes) {
    this._checkForErrors();
    if (!this._registered || "name" in changes) {
      if (this._registered) {
        this._checkName();
        if (this.formDirective) {
          const oldName = changes["name"].previousValue;
          this.formDirective.removeControl({
            name: oldName,
            path: this._getPath(oldName)
          });
        }
      }
      this._setUpControl();
    }
    if ("isDisabled" in changes) {
      this._updateDisabled(changes);
    }
    if (isPropertyUpdated(changes, this.viewModel)) {
      this._updateValue(this.model);
      this.viewModel = this.model;
    }
  }
  ngOnDestroy() {
    this.formDirective?.removeControl(this);
  }
  get path() {
    return this._getPath(this.name);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  _setUpControl() {
    this._setUpdateStrategy();
    this._isStandalone() ? this._setUpStandalone() : this.formDirective.addControl(this);
    this._registered = true;
  }
  _setUpdateStrategy() {
    if (this.options && this.options.updateOn != null) {
      this.control._updateOn = this.options.updateOn;
    }
  }
  _isStandalone() {
    return !this._parent || !!(this.options && this.options.standalone);
  }
  _setUpStandalone() {
    setUpControl(this.control, this, this.callSetDisabledState);
    this.control.updateValueAndValidity({
      emitEvent: false
    });
  }
  _checkForErrors() {
    if ((typeof ngDevMode === "undefined" || ngDevMode) && !this._isStandalone()) {
      checkParentType$1(this._parent);
    }
    this._checkName();
  }
  _checkName() {
    if (this.options && this.options.name) this.name = this.options.name;
    if (!this._isStandalone() && !this.name && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw missingNameException();
    }
  }
  _updateValue(value) {
    resolvedPromise.then(() => {
      this.control.setValue(value, {
        emitViewToModelChange: false
      });
      this._changeDetectorRef?.markForCheck();
    });
  }
  _updateDisabled(changes) {
    const disabledValue = changes["isDisabled"].currentValue;
    const isDisabled = disabledValue !== 0 && booleanAttribute(disabledValue);
    resolvedPromise.then(() => {
      if (isDisabled && !this.control.disabled) {
        this.control.disable();
      } else if (!isDisabled && this.control.disabled) {
        this.control.enable();
      }
      this._changeDetectorRef?.markForCheck();
    });
  }
  _getPath(controlName) {
    return this._parent ? controlPath(controlName, this._parent) : [controlName];
  }
  static ɵfac = function NgModel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgModel)(ɵɵdirectiveInject(ControlContainer, 9), ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10), ɵɵdirectiveInject(NG_VALUE_ACCESSOR, 10), ɵɵdirectiveInject(ChangeDetectorRef, 8), ɵɵdirectiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _NgModel,
    selectors: [["", "ngModel", "", 3, "formControlName", "", 3, "formControl", ""]],
    inputs: {
      name: "name",
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"],
      options: [0, "ngModelOptions", "options"]
    },
    outputs: {
      update: "ngModelChange"
    },
    exportAs: ["ngModel"],
    standalone: false,
    features: [ɵɵProvidersFeature([formControlBinding$1]), ɵɵInheritDefinitionFeature, ɵɵNgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgModel, [{
    type: Directive,
    args: [{
      selector: "[ngModel]:not([formControlName]):not([formControl])",
      providers: [formControlBinding$1],
      exportAs: "ngModel",
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: ChangeDetectorRef,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [ChangeDetectorRef]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], {
    name: [{
      type: Input
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    options: [{
      type: Input,
      args: ["ngModelOptions"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
function checkParentType$1(parent) {
  if (!(parent instanceof NgModelGroup) && parent instanceof AbstractFormGroupDirective) {
    throw formGroupNameException();
  } else if (!(parent instanceof NgModelGroup) && !(parent instanceof NgForm)) {
    throw modelParentException();
  }
}
var ɵNgNoValidate = class _ɵNgNoValidate {
  static ɵfac = function ɵNgNoValidate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ɵNgNoValidate)();
  };
  static ɵdir = ɵɵdefineDirective({
    type: _ɵNgNoValidate,
    selectors: [["form", 3, "ngNoForm", "", 3, "ngNativeValidate", ""]],
    hostAttrs: ["novalidate", ""],
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ɵNgNoValidate, [{
    type: Directive,
    args: [{
      selector: "form:not([ngNoForm]):not([ngNativeValidate])",
      host: {
        "novalidate": ""
      },
      standalone: false
    }]
  }], null, null);
})();
var NUMBER_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => NumberValueAccessor),
  multi: true
};
var NumberValueAccessor = class _NumberValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    const normalizedValue = value == null ? "" : value;
    this.setProperty("value", normalizedValue);
  }
  registerOnChange(fn) {
    this.onChange = (value) => {
      fn(value == "" ? null : parseFloat(value));
    };
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵNumberValueAccessor_BaseFactory;
    return function NumberValueAccessor_Factory(__ngFactoryType__) {
      return (ɵNumberValueAccessor_BaseFactory || (ɵNumberValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_NumberValueAccessor)))(__ngFactoryType__ || _NumberValueAccessor);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _NumberValueAccessor,
    selectors: [["input", "type", "number", "formControlName", ""], ["input", "type", "number", "formControl", ""], ["input", "type", "number", "ngModel", ""]],
    hostBindings: function NumberValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("input", function NumberValueAccessor_input_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function NumberValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [ɵɵProvidersFeature([NUMBER_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NumberValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=number][formControlName],input[type=number][formControl],input[type=number][ngModel]",
      host: {
        "(input)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [NUMBER_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var RADIO_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => RadioControlValueAccessor),
  multi: true
};
function throwNameError() {
  throw new RuntimeError(1202, `
      If you define both a name and a formControlName attribute on your radio button, their values
      must match. Ex: <input type="radio" formControlName="food" name="food">
    `);
}
var RadioControlRegistry = class _RadioControlRegistry {
  _accessors = [];
  add(control, accessor) {
    this._accessors.push([control, accessor]);
  }
  remove(accessor) {
    for (let i = this._accessors.length - 1; i >= 0; --i) {
      if (this._accessors[i][1] === accessor) {
        this._accessors.splice(i, 1);
        return;
      }
    }
  }
  select(accessor) {
    this._accessors.forEach((c) => {
      if (this._isSameGroup(c, accessor) && c[1] !== accessor) {
        c[1].fireUncheck(accessor.value);
      }
    });
  }
  _isSameGroup(controlPair, accessor) {
    if (!controlPair[0].control) return false;
    return controlPair[0]._parent === accessor._control._parent && controlPair[1].name === accessor.name;
  }
  static ɵfac = function RadioControlRegistry_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RadioControlRegistry)();
  };
  static ɵprov = ɵɵdefineInjectable({
    token: _RadioControlRegistry,
    factory: _RadioControlRegistry.ɵfac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RadioControlRegistry, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var RadioControlValueAccessor = class _RadioControlValueAccessor extends BuiltInControlValueAccessor {
  _registry;
  _injector;
  _state;
  _control;
  _fn;
  setDisabledStateFired = false;
  onChange = () => {
  };
  name;
  formControlName;
  value;
  callSetDisabledState = inject(CALL_SET_DISABLED_STATE, {
    optional: true
  }) ?? setDisabledStateDefault;
  constructor(renderer, elementRef, _registry, _injector) {
    super(renderer, elementRef);
    this._registry = _registry;
    this._injector = _injector;
  }
  ngOnInit() {
    this._control = this._injector.get(NgControl);
    this._checkName();
    this._registry.add(this._control, this);
  }
  ngOnDestroy() {
    this._registry.remove(this);
  }
  writeValue(value) {
    this._state = value === this.value;
    this.setProperty("checked", this._state);
  }
  registerOnChange(fn) {
    this._fn = fn;
    this.onChange = () => {
      fn(this.value);
      this._registry.select(this);
    };
  }
  setDisabledState(isDisabled) {
    if (this.setDisabledStateFired || isDisabled || this.callSetDisabledState === "whenDisabledForLegacyCode") {
      this.setProperty("disabled", isDisabled);
    }
    this.setDisabledStateFired = true;
  }
  fireUncheck(value) {
    this.writeValue(value);
  }
  _checkName() {
    if (this.name && this.formControlName && this.name !== this.formControlName && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwNameError();
    }
    if (!this.name && this.formControlName) this.name = this.formControlName;
  }
  static ɵfac = function RadioControlValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RadioControlValueAccessor)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(RadioControlRegistry), ɵɵdirectiveInject(Injector));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _RadioControlValueAccessor,
    selectors: [["input", "type", "radio", "formControlName", ""], ["input", "type", "radio", "formControl", ""], ["input", "type", "radio", "ngModel", ""]],
    hostBindings: function RadioControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("change", function RadioControlValueAccessor_change_HostBindingHandler() {
          return ctx.onChange();
        })("blur", function RadioControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      name: "name",
      formControlName: "formControlName",
      value: "value"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([RADIO_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RadioControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=radio][formControlName],input[type=radio][formControl],input[type=radio][ngModel]",
      host: {
        "(change)": "onChange()",
        "(blur)": "onTouched()"
      },
      providers: [RADIO_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: RadioControlRegistry
  }, {
    type: Injector
  }], {
    name: [{
      type: Input
    }],
    formControlName: [{
      type: Input
    }],
    value: [{
      type: Input
    }]
  });
})();
var RANGE_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => RangeValueAccessor),
  multi: true
};
var RangeValueAccessor = class _RangeValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    this.setProperty("value", parseFloat(value));
  }
  registerOnChange(fn) {
    this.onChange = (value) => {
      fn(value == "" ? null : parseFloat(value));
    };
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵRangeValueAccessor_BaseFactory;
    return function RangeValueAccessor_Factory(__ngFactoryType__) {
      return (ɵRangeValueAccessor_BaseFactory || (ɵRangeValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_RangeValueAccessor)))(__ngFactoryType__ || _RangeValueAccessor);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _RangeValueAccessor,
    selectors: [["input", "type", "range", "formControlName", ""], ["input", "type", "range", "formControl", ""], ["input", "type", "range", "ngModel", ""]],
    hostBindings: function RangeValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("change", function RangeValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("input", function RangeValueAccessor_input_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function RangeValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [ɵɵProvidersFeature([RANGE_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RangeValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=range][formControlName],input[type=range][formControl],input[type=range][ngModel]",
      host: {
        "(change)": "onChange($any($event.target).value)",
        "(input)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [RANGE_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var FormArray = class extends AbstractControl {
  constructor(controls, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    this.controls = controls;
    this._initObservables();
    this._setUpdateStrategy(validatorOrOpts);
    this._setUpControls();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
  }
  controls;
  at(index) {
    return this.controls[this._adjustIndex(index)];
  }
  push(control, options = {}) {
    if (Array.isArray(control)) {
      control.forEach((ctrl) => {
        this.controls.push(ctrl);
        this._registerControl(ctrl);
      });
    } else {
      this.controls.push(control);
      this._registerControl(control);
    }
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  insert(index, control, options = {}) {
    this.controls.splice(index, 0, control);
    this._registerControl(control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  removeAt(index, options = {}) {
    let adjustedIndex = this._adjustIndex(index);
    if (adjustedIndex < 0) adjustedIndex = 0;
    if (this.controls[adjustedIndex]) this.controls[adjustedIndex]._registerOnCollectionChange(() => {
    });
    this.controls.splice(adjustedIndex, 1);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  setControl(index, control, options = {}) {
    let adjustedIndex = this._adjustIndex(index);
    if (adjustedIndex < 0) adjustedIndex = 0;
    if (this.controls[adjustedIndex]) this.controls[adjustedIndex]._registerOnCollectionChange(() => {
    });
    this.controls.splice(adjustedIndex, 1);
    if (control) {
      this.controls.splice(adjustedIndex, 0, control);
      this._registerControl(control);
    }
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  get length() {
    return this.controls.length;
  }
  setValue(value, options = {}) {
    assertAllValuesPresent(this, false, value);
    value.forEach((newValue, index) => {
      assertControlPresent(this, false, index);
      this.at(index).setValue(newValue, {
        onlySelf: true,
        emitEvent: options.emitEvent
      });
    });
    this.updateValueAndValidity(options);
  }
  patchValue(value, options = {}) {
    if (value == null) return;
    value.forEach((newValue, index) => {
      if (this.at(index)) {
        this.at(index).patchValue(newValue, {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      }
    });
    this.updateValueAndValidity(options);
  }
  reset(value = [], options = {}) {
    this._forEachChild((control, index) => {
      control.reset(value[index], __spreadProps(__spreadValues({}, options), {
        onlySelf: true
      }));
    });
    this._updatePristine(options, this);
    this._updateTouched(options, this);
    this.updateValueAndValidity(options);
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  getRawValue() {
    return this.controls.map((control) => control.getRawValue());
  }
  clear(options = {}) {
    if (this.controls.length < 1) return;
    this._forEachChild((control) => control._registerOnCollectionChange(() => {
    }));
    this.controls.splice(0);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  _adjustIndex(index) {
    return index < 0 ? index + this.length : index;
  }
  _syncPendingControls() {
    let subtreeUpdated = this.controls.reduce((updated, child) => {
      return child._syncPendingControls() ? true : updated;
    }, false);
    if (subtreeUpdated) this.updateValueAndValidity({
      onlySelf: true
    });
    return subtreeUpdated;
  }
  _forEachChild(cb) {
    this.controls.forEach((control, index) => {
      cb(control, index);
    });
  }
  _updateValue() {
    this.value = this.controls.filter((control) => control.enabled || this.disabled).map((control) => control.value);
  }
  _anyControls(condition) {
    return this.controls.some((control) => control.enabled && condition(control));
  }
  _setUpControls() {
    this._forEachChild((control) => this._registerControl(control));
  }
  _allControlsDisabled() {
    for (const control of this.controls) {
      if (control.enabled) return false;
    }
    return this.controls.length > 0 || this.disabled;
  }
  _registerControl(control) {
    control.setParent(this);
    control._registerOnCollectionChange(this._onCollectionChange);
  }
  _find(name) {
    return this.at(name) ?? null;
  }
};
var AbstractFormDirective = class _AbstractFormDirective extends ControlContainer {
  callSetDisabledState;
  get submitted() {
    return untracked(this._submittedReactive);
  }
  set submitted(value) {
    this._submittedReactive.set(value);
  }
  _submitted = computed(() => this._submittedReactive(), ...ngDevMode ? [{
    debugName: "_submitted"
  }] : []);
  _submittedReactive = signal(false, ...ngDevMode ? [{
    debugName: "_submittedReactive"
  }] : []);
  _oldForm;
  _onCollectionChange = () => this._updateDomValue();
  directives = [];
  constructor(validators, asyncValidators, callSetDisabledState) {
    super();
    this.callSetDisabledState = callSetDisabledState;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnChanges(changes) {
    this.onChanges(changes);
  }
  ngOnDestroy() {
    this.onDestroy();
  }
  onChanges(changes) {
    this._checkFormPresent();
    if (changes.hasOwnProperty("form")) {
      this._updateValidators();
      this._updateDomValue();
      this._updateRegistrations();
      this._oldForm = this.form;
    }
  }
  onDestroy() {
    if (this.form) {
      cleanUpValidators(this.form, this);
      if (this.form._onCollectionChange === this._onCollectionChange) {
        this.form._registerOnCollectionChange(() => {
        });
      }
    }
  }
  get formDirective() {
    return this;
  }
  get path() {
    return [];
  }
  addControl(dir) {
    const ctrl = this.form.get(dir.path);
    setUpControl(ctrl, dir, this.callSetDisabledState);
    ctrl.updateValueAndValidity({
      emitEvent: false
    });
    this.directives.push(dir);
    return ctrl;
  }
  getControl(dir) {
    return this.form.get(dir.path);
  }
  removeControl(dir) {
    cleanUpControl(dir.control || null, dir, false);
    removeListItem$1(this.directives, dir);
  }
  addFormGroup(dir) {
    this._setUpFormContainer(dir);
  }
  removeFormGroup(dir) {
    this._cleanUpFormContainer(dir);
  }
  getFormGroup(dir) {
    return this.form.get(dir.path);
  }
  getFormArray(dir) {
    return this.form.get(dir.path);
  }
  addFormArray(dir) {
    this._setUpFormContainer(dir);
  }
  removeFormArray(dir) {
    this._cleanUpFormContainer(dir);
  }
  updateModel(dir, value) {
    const ctrl = this.form.get(dir.path);
    ctrl.setValue(value);
  }
  onReset() {
    this.resetForm();
  }
  resetForm(value = void 0, options = {}) {
    this.form.reset(value, options);
    this._submittedReactive.set(false);
  }
  onSubmit($event) {
    this.submitted = true;
    syncPendingControls(this.form, this.directives);
    this.ngSubmit.emit($event);
    this.form._events.next(new FormSubmittedEvent(this.control));
    return $event?.target?.method === "dialog";
  }
  _updateDomValue() {
    this.directives.forEach((dir) => {
      const oldCtrl = dir.control;
      const newCtrl = this.form.get(dir.path);
      if (oldCtrl !== newCtrl) {
        cleanUpControl(oldCtrl || null, dir);
        if (isFormControl(newCtrl)) {
          setUpControl(newCtrl, dir, this.callSetDisabledState);
          dir.control = newCtrl;
        }
      }
    });
    this.form._updateTreeValidity({
      emitEvent: false
    });
  }
  _setUpFormContainer(dir) {
    const ctrl = this.form.get(dir.path);
    setUpFormContainer(ctrl, dir);
    ctrl.updateValueAndValidity({
      emitEvent: false
    });
  }
  _cleanUpFormContainer(dir) {
    const ctrl = this.form?.get(dir.path);
    if (ctrl) {
      const isControlUpdated = cleanUpFormContainer(ctrl, dir);
      if (isControlUpdated) {
        ctrl.updateValueAndValidity({
          emitEvent: false
        });
      }
    }
  }
  _updateRegistrations() {
    this.form._registerOnCollectionChange(this._onCollectionChange);
    this._oldForm?._registerOnCollectionChange(() => {
    });
  }
  _updateValidators() {
    setUpValidators(this.form, this);
    if (this._oldForm) {
      cleanUpValidators(this._oldForm, this);
    }
  }
  _checkFormPresent() {
    if (!this.form && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw missingFormException();
    }
  }
  static ɵfac = function AbstractFormDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AbstractFormDirective)(ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10), ɵɵdirectiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _AbstractFormDirective,
    features: [ɵɵInheritDefinitionFeature, ɵɵNgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractFormDirective, [{
    type: Directive
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], null);
})();
var formDirectiveProvider$1 = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormArrayDirective)
};
var FormArrayDirective = class _FormArrayDirective extends AbstractFormDirective {
  form = null;
  ngSubmit = new EventEmitter();
  get control() {
    return this.form;
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵFormArrayDirective_BaseFactory;
    return function FormArrayDirective_Factory(__ngFactoryType__) {
      return (ɵFormArrayDirective_BaseFactory || (ɵFormArrayDirective_BaseFactory = ɵɵgetInheritedFactory(_FormArrayDirective)))(__ngFactoryType__ || _FormArrayDirective);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _FormArrayDirective,
    selectors: [["", "formArray", ""]],
    hostBindings: function FormArrayDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("submit", function FormArrayDirective_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function FormArrayDirective_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      form: [0, "formArray", "form"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [ɵɵProvidersFeature([formDirectiveProvider$1]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormArrayDirective, [{
    type: Directive,
    args: [{
      selector: "[formArray]",
      providers: [formDirectiveProvider$1],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      exportAs: "ngForm",
      standalone: false
    }]
  }], null, {
    form: [{
      type: Input,
      args: ["formArray"]
    }],
    ngSubmit: [{
      type: Output
    }]
  });
})();
var NG_MODEL_WITH_FORM_CONTROL_WARNING = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgModelWithFormControlWarning" : "");
var formControlBinding = {
  provide: NgControl,
  useExisting: forwardRef(() => FormControlDirective)
};
var FormControlDirective = class _FormControlDirective extends NgControl {
  _ngModelWarningConfig;
  callSetDisabledState;
  viewModel;
  form;
  set isDisabled(isDisabled) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      console.warn(disabledAttrWarning);
    }
  }
  model;
  update = new EventEmitter();
  static _ngModelWarningSentOnce = false;
  _ngModelWarningSent = false;
  constructor(validators, asyncValidators, valueAccessors, _ngModelWarningConfig, callSetDisabledState) {
    super();
    this._ngModelWarningConfig = _ngModelWarningConfig;
    this.callSetDisabledState = callSetDisabledState;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
    this.valueAccessor = selectValueAccessor(this, valueAccessors);
  }
  ngOnChanges(changes) {
    if (this._isControlChanged(changes)) {
      const previousForm = changes["form"].previousValue;
      if (previousForm) {
        cleanUpControl(previousForm, this, false);
      }
      setUpControl(this.form, this, this.callSetDisabledState);
      this.form.updateValueAndValidity({
        emitEvent: false
      });
    }
    if (isPropertyUpdated(changes, this.viewModel)) {
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        _ngModelWarning("formControl", _FormControlDirective, this, this._ngModelWarningConfig);
      }
      this.form.setValue(this.model);
      this.viewModel = this.model;
    }
  }
  ngOnDestroy() {
    if (this.form) {
      cleanUpControl(this.form, this, false);
    }
  }
  get path() {
    return [];
  }
  get control() {
    return this.form;
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  _isControlChanged(changes) {
    return changes.hasOwnProperty("form");
  }
  static ɵfac = function FormControlDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormControlDirective)(ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10), ɵɵdirectiveInject(NG_VALUE_ACCESSOR, 10), ɵɵdirectiveInject(NG_MODEL_WITH_FORM_CONTROL_WARNING, 8), ɵɵdirectiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _FormControlDirective,
    selectors: [["", "formControl", ""]],
    inputs: {
      form: [0, "formControl", "form"],
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"]
    },
    outputs: {
      update: "ngModelChange"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [ɵɵProvidersFeature([formControlBinding]), ɵɵInheritDefinitionFeature, ɵɵNgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormControlDirective, [{
    type: Directive,
    args: [{
      selector: "[formControl]",
      providers: [formControlBinding],
      exportAs: "ngForm",
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [NG_MODEL_WITH_FORM_CONTROL_WARNING]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], {
    form: [{
      type: Input,
      args: ["formControl"]
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
var formGroupNameProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormGroupName)
};
var FormGroupName = class _FormGroupName extends AbstractFormGroupDirective {
  name = null;
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  _checkParentType() {
    if (hasInvalidParent(this._parent) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw groupParentException();
    }
  }
  static ɵfac = function FormGroupName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormGroupName)(ɵɵdirectiveInject(ControlContainer, 13), ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _FormGroupName,
    selectors: [["", "formGroupName", ""]],
    inputs: {
      name: [0, "formGroupName", "name"]
    },
    standalone: false,
    features: [ɵɵProvidersFeature([formGroupNameProvider]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormGroupName, [{
    type: Directive,
    args: [{
      selector: "[formGroupName]",
      providers: [formGroupNameProvider],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formGroupName"]
    }]
  });
})();
var formArrayNameProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormArrayName)
};
var FormArrayName = class _FormArrayName extends ControlContainer {
  _parent;
  name = null;
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnInit() {
    if (hasInvalidParent(this._parent) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw arrayParentException();
    }
    this.formDirective.addFormArray(this);
  }
  ngOnDestroy() {
    this.formDirective?.removeFormArray(this);
  }
  get control() {
    return this.formDirective.getFormArray(this);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  static ɵfac = function FormArrayName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormArrayName)(ɵɵdirectiveInject(ControlContainer, 13), ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _FormArrayName,
    selectors: [["", "formArrayName", ""]],
    inputs: {
      name: [0, "formArrayName", "name"]
    },
    standalone: false,
    features: [ɵɵProvidersFeature([formArrayNameProvider]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormArrayName, [{
    type: Directive,
    args: [{
      selector: "[formArrayName]",
      providers: [formArrayNameProvider],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formArrayName"]
    }]
  });
})();
function hasInvalidParent(parent) {
  return !(parent instanceof FormGroupName) && !(parent instanceof AbstractFormDirective) && !(parent instanceof FormArrayName);
}
var controlNameBinding = {
  provide: NgControl,
  useExisting: forwardRef(() => FormControlName)
};
var FormControlName = class _FormControlName extends NgControl {
  _ngModelWarningConfig;
  _added = false;
  viewModel;
  control;
  name = null;
  set isDisabled(isDisabled) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      console.warn(disabledAttrWarning);
    }
  }
  model;
  update = new EventEmitter();
  static _ngModelWarningSentOnce = false;
  _ngModelWarningSent = false;
  constructor(parent, validators, asyncValidators, valueAccessors, _ngModelWarningConfig) {
    super();
    this._ngModelWarningConfig = _ngModelWarningConfig;
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
    this.valueAccessor = selectValueAccessor(this, valueAccessors);
  }
  ngOnChanges(changes) {
    if (!this._added) this._setUpControl();
    if (isPropertyUpdated(changes, this.viewModel)) {
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        _ngModelWarning("formControlName", _FormControlName, this, this._ngModelWarningConfig);
      }
      this.viewModel = this.model;
      this.formDirective.updateModel(this, this.model);
    }
  }
  ngOnDestroy() {
    this.formDirective?.removeControl(this);
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  _setUpControl() {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      checkParentType(this._parent, this.name);
    }
    this.control = this.formDirective.addControl(this);
    this._added = true;
  }
  static ɵfac = function FormControlName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormControlName)(ɵɵdirectiveInject(ControlContainer, 13), ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10), ɵɵdirectiveInject(NG_VALUE_ACCESSOR, 10), ɵɵdirectiveInject(NG_MODEL_WITH_FORM_CONTROL_WARNING, 8));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _FormControlName,
    selectors: [["", "formControlName", ""]],
    inputs: {
      name: [0, "formControlName", "name"],
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"]
    },
    outputs: {
      update: "ngModelChange"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([controlNameBinding]), ɵɵInheritDefinitionFeature, ɵɵNgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormControlName, [{
    type: Directive,
    args: [{
      selector: "[formControlName]",
      providers: [controlNameBinding],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [NG_MODEL_WITH_FORM_CONTROL_WARNING]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formControlName"]
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
function checkParentType(parent, name) {
  if (!(parent instanceof FormGroupName) && parent instanceof AbstractFormGroupDirective) {
    throw ngModelGroupException();
  } else if (!(parent instanceof FormGroupName) && !(parent instanceof AbstractFormDirective) && !(parent instanceof FormArrayName)) {
    throw controlParentException(name);
  }
}
var formDirectiveProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormGroupDirective)
};
var FormGroupDirective = class _FormGroupDirective extends AbstractFormDirective {
  form = null;
  ngSubmit = new EventEmitter();
  get control() {
    return this.form;
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵFormGroupDirective_BaseFactory;
    return function FormGroupDirective_Factory(__ngFactoryType__) {
      return (ɵFormGroupDirective_BaseFactory || (ɵFormGroupDirective_BaseFactory = ɵɵgetInheritedFactory(_FormGroupDirective)))(__ngFactoryType__ || _FormGroupDirective);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _FormGroupDirective,
    selectors: [["", "formGroup", ""]],
    hostBindings: function FormGroupDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("submit", function FormGroupDirective_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function FormGroupDirective_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      form: [0, "formGroup", "form"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [ɵɵProvidersFeature([formDirectiveProvider]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormGroupDirective, [{
    type: Directive,
    args: [{
      selector: "[formGroup]",
      providers: [formDirectiveProvider],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      exportAs: "ngForm",
      standalone: false
    }]
  }], null, {
    form: [{
      type: Input,
      args: ["formGroup"]
    }],
    ngSubmit: [{
      type: Output
    }]
  });
})();
var SELECT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => SelectControlValueAccessor),
  multi: true
};
function _buildValueString$1(id, value) {
  if (id == null) return `${value}`;
  if (value && typeof value === "object") value = "Object";
  return `${id}: ${value}`.slice(0, 50);
}
function _extractId$1(valueString) {
  return valueString.split(":")[0];
}
var SelectControlValueAccessor = class _SelectControlValueAccessor extends BuiltInControlValueAccessor {
  value;
  _optionMap = /* @__PURE__ */ new Map();
  _idCounter = 0;
  set compareWith(fn) {
    if (typeof fn !== "function" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw new RuntimeError(1201, `compareWith must be a function, but received ${JSON.stringify(fn)}`);
    }
    this._compareWith = fn;
  }
  _compareWith = Object.is;
  appRefInjector = inject(ApplicationRef).injector;
  destroyRef = inject(DestroyRef);
  cdr = inject(ChangeDetectorRef);
  _queuedWrite = false;
  _writeValueAfterRender() {
    if (this._queuedWrite || this.appRefInjector.destroyed) {
      return;
    }
    this._queuedWrite = true;
    afterNextRender({
      write: () => {
        if (this.destroyRef.destroyed) {
          return;
        }
        this._queuedWrite = false;
        this.writeValue(this.value);
      }
    }, {
      injector: this.appRefInjector
    });
  }
  writeValue(value) {
    this.cdr.markForCheck();
    this.value = value;
    const id = this._getOptionId(value);
    const valueString = _buildValueString$1(id, value);
    this.setProperty("value", valueString);
  }
  registerOnChange(fn) {
    this.onChange = (valueString) => {
      this.value = this._getOptionValue(valueString);
      fn(this.value);
    };
  }
  _registerOption() {
    return (this._idCounter++).toString();
  }
  _getOptionId(value) {
    for (const id of this._optionMap.keys()) {
      if (this._compareWith(this._optionMap.get(id), value)) return id;
    }
    return null;
  }
  _getOptionValue(valueString) {
    const id = _extractId$1(valueString);
    return this._optionMap.has(id) ? this._optionMap.get(id) : valueString;
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵSelectControlValueAccessor_BaseFactory;
    return function SelectControlValueAccessor_Factory(__ngFactoryType__) {
      return (ɵSelectControlValueAccessor_BaseFactory || (ɵSelectControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_SelectControlValueAccessor)))(__ngFactoryType__ || _SelectControlValueAccessor);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _SelectControlValueAccessor,
    selectors: [["select", "formControlName", "", 3, "multiple", ""], ["select", "formControl", "", 3, "multiple", ""], ["select", "ngModel", "", 3, "multiple", ""]],
    hostBindings: function SelectControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("change", function SelectControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function SelectControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      compareWith: "compareWith"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([SELECT_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]",
      host: {
        "(change)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [SELECT_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, {
    compareWith: [{
      type: Input
    }]
  });
})();
var NgSelectOption = class _NgSelectOption {
  _element;
  _renderer;
  _select;
  id;
  constructor(_element, _renderer, _select) {
    this._element = _element;
    this._renderer = _renderer;
    this._select = _select;
    if (this._select) this.id = this._select._registerOption();
  }
  set ngValue(value) {
    if (this._select == null) return;
    this._select._optionMap.set(this.id, value);
    this._setElementValue(_buildValueString$1(this.id, value));
    this._select._writeValueAfterRender();
  }
  set value(value) {
    this._setElementValue(value);
    this._select?._writeValueAfterRender();
  }
  _setElementValue(value) {
    this._renderer.setProperty(this._element.nativeElement, "value", value);
  }
  ngOnDestroy() {
    this._select?._optionMap.delete(this.id);
    this._select?._writeValueAfterRender();
  }
  static ɵfac = function NgSelectOption_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgSelectOption)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(SelectControlValueAccessor, 9));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _NgSelectOption,
    selectors: [["option"]],
    inputs: {
      ngValue: "ngValue",
      value: "value"
    },
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgSelectOption, [{
    type: Directive,
    args: [{
      selector: "option",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: SelectControlValueAccessor,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }], {
    ngValue: [{
      type: Input,
      args: ["ngValue"]
    }],
    value: [{
      type: Input,
      args: ["value"]
    }]
  });
})();
var SELECT_MULTIPLE_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => SelectMultipleControlValueAccessor),
  multi: true
};
function _buildValueString(id, value) {
  if (id == null) return `${value}`;
  if (typeof value === "string") value = `'${value}'`;
  if (value && typeof value === "object") value = "Object";
  return `${id}: ${value}`.slice(0, 50);
}
function _extractId(valueString) {
  return valueString.split(":")[0];
}
var SelectMultipleControlValueAccessor = class _SelectMultipleControlValueAccessor extends BuiltInControlValueAccessor {
  value;
  _optionMap = /* @__PURE__ */ new Map();
  _idCounter = 0;
  set compareWith(fn) {
    if (typeof fn !== "function" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw new RuntimeError(1201, `compareWith must be a function, but received ${JSON.stringify(fn)}`);
    }
    this._compareWith = fn;
  }
  _compareWith = Object.is;
  writeValue(value) {
    this.value = value;
    let optionSelectedStateSetter;
    if (Array.isArray(value)) {
      const ids = value.map((v) => this._getOptionId(v));
      optionSelectedStateSetter = (opt, id) => {
        opt._setSelected(ids.indexOf(id) > -1);
      };
    } else {
      optionSelectedStateSetter = (opt) => {
        opt._setSelected(false);
      };
    }
    this._optionMap.forEach(optionSelectedStateSetter);
  }
  registerOnChange(fn) {
    this.onChange = (element) => {
      const selected = [];
      const selectedOptions = element.selectedOptions;
      if (selectedOptions !== void 0) {
        const options = selectedOptions;
        for (let i = 0; i < options.length; i++) {
          const opt = options[i];
          const val = this._getOptionValue(opt.value);
          selected.push(val);
        }
      } else {
        const options = element.options;
        for (let i = 0; i < options.length; i++) {
          const opt = options[i];
          if (opt.selected) {
            const val = this._getOptionValue(opt.value);
            selected.push(val);
          }
        }
      }
      this.value = selected;
      fn(selected);
    };
  }
  _registerOption(value) {
    const id = (this._idCounter++).toString();
    this._optionMap.set(id, value);
    return id;
  }
  _getOptionId(value) {
    for (const id of this._optionMap.keys()) {
      if (this._compareWith(this._optionMap.get(id)._value, value)) return id;
    }
    return null;
  }
  _getOptionValue(valueString) {
    const id = _extractId(valueString);
    return this._optionMap.has(id) ? this._optionMap.get(id)._value : valueString;
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵSelectMultipleControlValueAccessor_BaseFactory;
    return function SelectMultipleControlValueAccessor_Factory(__ngFactoryType__) {
      return (ɵSelectMultipleControlValueAccessor_BaseFactory || (ɵSelectMultipleControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_SelectMultipleControlValueAccessor)))(__ngFactoryType__ || _SelectMultipleControlValueAccessor);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _SelectMultipleControlValueAccessor,
    selectors: [["select", "multiple", "", "formControlName", ""], ["select", "multiple", "", "formControl", ""], ["select", "multiple", "", "ngModel", ""]],
    hostBindings: function SelectMultipleControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("change", function SelectMultipleControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target);
        })("blur", function SelectMultipleControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      compareWith: "compareWith"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([SELECT_MULTIPLE_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectMultipleControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "select[multiple][formControlName],select[multiple][formControl],select[multiple][ngModel]",
      host: {
        "(change)": "onChange($event.target)",
        "(blur)": "onTouched()"
      },
      providers: [SELECT_MULTIPLE_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, {
    compareWith: [{
      type: Input
    }]
  });
})();
var ɵNgSelectMultipleOption = class _ɵNgSelectMultipleOption {
  _element;
  _renderer;
  _select;
  id;
  _value;
  constructor(_element, _renderer, _select) {
    this._element = _element;
    this._renderer = _renderer;
    this._select = _select;
    if (this._select) {
      this.id = this._select._registerOption(this);
    }
  }
  set ngValue(value) {
    if (this._select == null) return;
    this._value = value;
    this._setElementValue(_buildValueString(this.id, value));
    this._select.writeValue(this._select.value);
  }
  set value(value) {
    if (this._select) {
      this._value = value;
      this._setElementValue(_buildValueString(this.id, value));
      this._select.writeValue(this._select.value);
    } else {
      this._setElementValue(value);
    }
  }
  _setElementValue(value) {
    this._renderer.setProperty(this._element.nativeElement, "value", value);
  }
  _setSelected(selected) {
    this._renderer.setProperty(this._element.nativeElement, "selected", selected);
  }
  ngOnDestroy() {
    if (this._select) {
      this._select._optionMap.delete(this.id);
      this._select.writeValue(this._select.value);
    }
  }
  static ɵfac = function ɵNgSelectMultipleOption_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ɵNgSelectMultipleOption)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(SelectMultipleControlValueAccessor, 9));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _ɵNgSelectMultipleOption,
    selectors: [["option"]],
    inputs: {
      ngValue: "ngValue",
      value: "value"
    },
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ɵNgSelectMultipleOption, [{
    type: Directive,
    args: [{
      selector: "option",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: SelectMultipleControlValueAccessor,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }], {
    ngValue: [{
      type: Input,
      args: ["ngValue"]
    }],
    value: [{
      type: Input,
      args: ["value"]
    }]
  });
})();
function toInteger(value) {
  return typeof value === "number" ? value : parseInt(value, 10);
}
function toFloat(value) {
  return typeof value === "number" ? value : parseFloat(value);
}
var AbstractValidatorDirective = class _AbstractValidatorDirective {
  _validator = nullValidator;
  _onChange;
  _enabled;
  ngOnChanges(changes) {
    if (this.inputName in changes) {
      const input2 = this.normalizeInput(changes[this.inputName].currentValue);
      this._enabled = this.enabled(input2);
      this._validator = this._enabled ? this.createValidator(input2) : nullValidator;
      this._onChange?.();
    }
  }
  validate(control) {
    return this._validator(control);
  }
  registerOnValidatorChange(fn) {
    this._onChange = fn;
  }
  enabled(input2) {
    return input2 != null;
  }
  static ɵfac = function AbstractValidatorDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AbstractValidatorDirective)();
  };
  static ɵdir = ɵɵdefineDirective({
    type: _AbstractValidatorDirective,
    features: [ɵɵNgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractValidatorDirective, [{
    type: Directive
  }], null, null);
})();
var MAX_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxValidator),
  multi: true
};
var MaxValidator = class _MaxValidator extends AbstractValidatorDirective {
  max;
  inputName = "max";
  normalizeInput = (input2) => toFloat(input2);
  createValidator = (max) => maxValidator(max);
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵMaxValidator_BaseFactory;
    return function MaxValidator_Factory(__ngFactoryType__) {
      return (ɵMaxValidator_BaseFactory || (ɵMaxValidator_BaseFactory = ɵɵgetInheritedFactory(_MaxValidator)))(__ngFactoryType__ || _MaxValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _MaxValidator,
    selectors: [["input", "type", "number", "max", "", "formControlName", ""], ["input", "type", "number", "max", "", "formControl", ""], ["input", "type", "number", "max", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MaxValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("max", ctx._enabled ? ctx.max : null);
      }
    },
    inputs: {
      max: "max"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([MAX_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaxValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=number][max][formControlName],input[type=number][max][formControl],input[type=number][max][ngModel]",
      providers: [MAX_VALIDATOR],
      host: {
        "[attr.max]": "_enabled ? max : null"
      },
      standalone: false
    }]
  }], null, {
    max: [{
      type: Input
    }]
  });
})();
var MIN_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinValidator),
  multi: true
};
var MinValidator = class _MinValidator extends AbstractValidatorDirective {
  min;
  inputName = "min";
  normalizeInput = (input2) => toFloat(input2);
  createValidator = (min) => minValidator(min);
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵMinValidator_BaseFactory;
    return function MinValidator_Factory(__ngFactoryType__) {
      return (ɵMinValidator_BaseFactory || (ɵMinValidator_BaseFactory = ɵɵgetInheritedFactory(_MinValidator)))(__ngFactoryType__ || _MinValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _MinValidator,
    selectors: [["input", "type", "number", "min", "", "formControlName", ""], ["input", "type", "number", "min", "", "formControl", ""], ["input", "type", "number", "min", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MinValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("min", ctx._enabled ? ctx.min : null);
      }
    },
    inputs: {
      min: "min"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([MIN_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MinValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=number][min][formControlName],input[type=number][min][formControl],input[type=number][min][ngModel]",
      providers: [MIN_VALIDATOR],
      host: {
        "[attr.min]": "_enabled ? min : null"
      },
      standalone: false
    }]
  }], null, {
    min: [{
      type: Input
    }]
  });
})();
var REQUIRED_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => RequiredValidator),
  multi: true
};
var CHECKBOX_REQUIRED_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => CheckboxRequiredValidator),
  multi: true
};
var RequiredValidator = class _RequiredValidator extends AbstractValidatorDirective {
  required;
  inputName = "required";
  normalizeInput = booleanAttribute;
  createValidator = (input2) => requiredValidator;
  enabled(input2) {
    return input2;
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵRequiredValidator_BaseFactory;
    return function RequiredValidator_Factory(__ngFactoryType__) {
      return (ɵRequiredValidator_BaseFactory || (ɵRequiredValidator_BaseFactory = ɵɵgetInheritedFactory(_RequiredValidator)))(__ngFactoryType__ || _RequiredValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _RequiredValidator,
    selectors: [["", "required", "", "formControlName", "", 3, "type", "checkbox"], ["", "required", "", "formControl", "", 3, "type", "checkbox"], ["", "required", "", "ngModel", "", 3, "type", "checkbox"]],
    hostVars: 1,
    hostBindings: function RequiredValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("required", ctx._enabled ? "" : null);
      }
    },
    inputs: {
      required: "required"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([REQUIRED_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RequiredValidator, [{
    type: Directive,
    args: [{
      selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]",
      providers: [REQUIRED_VALIDATOR],
      host: {
        "[attr.required]": '_enabled ? "" : null'
      },
      standalone: false
    }]
  }], null, {
    required: [{
      type: Input
    }]
  });
})();
var CheckboxRequiredValidator = class _CheckboxRequiredValidator extends RequiredValidator {
  createValidator = (input2) => requiredTrueValidator;
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵCheckboxRequiredValidator_BaseFactory;
    return function CheckboxRequiredValidator_Factory(__ngFactoryType__) {
      return (ɵCheckboxRequiredValidator_BaseFactory || (ɵCheckboxRequiredValidator_BaseFactory = ɵɵgetInheritedFactory(_CheckboxRequiredValidator)))(__ngFactoryType__ || _CheckboxRequiredValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _CheckboxRequiredValidator,
    selectors: [["input", "type", "checkbox", "required", "", "formControlName", ""], ["input", "type", "checkbox", "required", "", "formControl", ""], ["input", "type", "checkbox", "required", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function CheckboxRequiredValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("required", ctx._enabled ? "" : null);
      }
    },
    standalone: false,
    features: [ɵɵProvidersFeature([CHECKBOX_REQUIRED_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckboxRequiredValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=checkbox][required][formControlName],input[type=checkbox][required][formControl],input[type=checkbox][required][ngModel]",
      providers: [CHECKBOX_REQUIRED_VALIDATOR],
      host: {
        "[attr.required]": '_enabled ? "" : null'
      },
      standalone: false
    }]
  }], null, null);
})();
var EMAIL_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => EmailValidator),
  multi: true
};
var EmailValidator = class _EmailValidator extends AbstractValidatorDirective {
  email;
  inputName = "email";
  normalizeInput = booleanAttribute;
  createValidator = (input2) => emailValidator;
  enabled(input2) {
    return input2;
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵEmailValidator_BaseFactory;
    return function EmailValidator_Factory(__ngFactoryType__) {
      return (ɵEmailValidator_BaseFactory || (ɵEmailValidator_BaseFactory = ɵɵgetInheritedFactory(_EmailValidator)))(__ngFactoryType__ || _EmailValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _EmailValidator,
    selectors: [["", "email", "", "formControlName", ""], ["", "email", "", "formControl", ""], ["", "email", "", "ngModel", ""]],
    inputs: {
      email: "email"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([EMAIL_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailValidator, [{
    type: Directive,
    args: [{
      selector: "[email][formControlName],[email][formControl],[email][ngModel]",
      providers: [EMAIL_VALIDATOR],
      standalone: false
    }]
  }], null, {
    email: [{
      type: Input
    }]
  });
})();
var MIN_LENGTH_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinLengthValidator),
  multi: true
};
var MinLengthValidator = class _MinLengthValidator extends AbstractValidatorDirective {
  minlength;
  inputName = "minlength";
  normalizeInput = (input2) => toInteger(input2);
  createValidator = (minlength) => minLengthValidator(minlength);
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵMinLengthValidator_BaseFactory;
    return function MinLengthValidator_Factory(__ngFactoryType__) {
      return (ɵMinLengthValidator_BaseFactory || (ɵMinLengthValidator_BaseFactory = ɵɵgetInheritedFactory(_MinLengthValidator)))(__ngFactoryType__ || _MinLengthValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _MinLengthValidator,
    selectors: [["", "minlength", "", "formControlName", ""], ["", "minlength", "", "formControl", ""], ["", "minlength", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MinLengthValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("minlength", ctx._enabled ? ctx.minlength : null);
      }
    },
    inputs: {
      minlength: "minlength"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([MIN_LENGTH_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MinLengthValidator, [{
    type: Directive,
    args: [{
      selector: "[minlength][formControlName],[minlength][formControl],[minlength][ngModel]",
      providers: [MIN_LENGTH_VALIDATOR],
      host: {
        "[attr.minlength]": "_enabled ? minlength : null"
      },
      standalone: false
    }]
  }], null, {
    minlength: [{
      type: Input
    }]
  });
})();
var MAX_LENGTH_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxLengthValidator),
  multi: true
};
var MaxLengthValidator = class _MaxLengthValidator extends AbstractValidatorDirective {
  maxlength;
  inputName = "maxlength";
  normalizeInput = (input2) => toInteger(input2);
  createValidator = (maxlength) => maxLengthValidator(maxlength);
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵMaxLengthValidator_BaseFactory;
    return function MaxLengthValidator_Factory(__ngFactoryType__) {
      return (ɵMaxLengthValidator_BaseFactory || (ɵMaxLengthValidator_BaseFactory = ɵɵgetInheritedFactory(_MaxLengthValidator)))(__ngFactoryType__ || _MaxLengthValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _MaxLengthValidator,
    selectors: [["", "maxlength", "", "formControlName", ""], ["", "maxlength", "", "formControl", ""], ["", "maxlength", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MaxLengthValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("maxlength", ctx._enabled ? ctx.maxlength : null);
      }
    },
    inputs: {
      maxlength: "maxlength"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([MAX_LENGTH_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaxLengthValidator, [{
    type: Directive,
    args: [{
      selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]",
      providers: [MAX_LENGTH_VALIDATOR],
      host: {
        "[attr.maxlength]": "_enabled ? maxlength : null"
      },
      standalone: false
    }]
  }], null, {
    maxlength: [{
      type: Input
    }]
  });
})();
var PATTERN_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => PatternValidator),
  multi: true
};
var PatternValidator = class _PatternValidator extends AbstractValidatorDirective {
  pattern;
  inputName = "pattern";
  normalizeInput = (input2) => input2;
  createValidator = (input2) => patternValidator(input2);
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵPatternValidator_BaseFactory;
    return function PatternValidator_Factory(__ngFactoryType__) {
      return (ɵPatternValidator_BaseFactory || (ɵPatternValidator_BaseFactory = ɵɵgetInheritedFactory(_PatternValidator)))(__ngFactoryType__ || _PatternValidator);
    };
  })();
  static ɵdir = ɵɵdefineDirective({
    type: _PatternValidator,
    selectors: [["", "pattern", "", "formControlName", ""], ["", "pattern", "", "formControl", ""], ["", "pattern", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function PatternValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("pattern", ctx._enabled ? ctx.pattern : null);
      }
    },
    inputs: {
      pattern: "pattern"
    },
    standalone: false,
    features: [ɵɵProvidersFeature([PATTERN_VALIDATOR]), ɵɵInheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatternValidator, [{
    type: Directive,
    args: [{
      selector: "[pattern][formControlName],[pattern][formControl],[pattern][ngModel]",
      providers: [PATTERN_VALIDATOR],
      host: {
        "[attr.pattern]": "_enabled ? pattern : null"
      },
      standalone: false
    }]
  }], null, {
    pattern: [{
      type: Input
    }]
  });
})();
var SHARED_FORM_DIRECTIVES = [ɵNgNoValidate, NgSelectOption, ɵNgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator];
var TEMPLATE_DRIVEN_DIRECTIVES = [NgModel, NgModelGroup, NgForm];
var REACTIVE_DRIVEN_DIRECTIVES = [FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName];
var ɵInternalFormsSharedModule = class _ɵInternalFormsSharedModule {
  static ɵfac = function ɵInternalFormsSharedModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ɵInternalFormsSharedModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _ɵInternalFormsSharedModule,
    declarations: [ɵNgNoValidate, NgSelectOption, ɵNgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator],
    exports: [ɵNgNoValidate, NgSelectOption, ɵNgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator]
  });
  static ɵinj = ɵɵdefineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ɵInternalFormsSharedModule, [{
    type: NgModule,
    args: [{
      declarations: SHARED_FORM_DIRECTIVES,
      exports: SHARED_FORM_DIRECTIVES
    }]
  }], null, null);
})();
function isAbstractControlOptions(options) {
  return !!options && (options.asyncValidators !== void 0 || options.validators !== void 0 || options.updateOn !== void 0);
}
var FormBuilder = class _FormBuilder {
  useNonNullable = false;
  get nonNullable() {
    const nnfb = new _FormBuilder();
    nnfb.useNonNullable = true;
    return nnfb;
  }
  group(controls, options = null) {
    const reducedControls = this._reduceControls(controls);
    let newOptions = {};
    if (isAbstractControlOptions(options)) {
      newOptions = options;
    } else if (options !== null) {
      newOptions.validators = options.validator;
      newOptions.asyncValidators = options.asyncValidator;
    }
    return new FormGroup(reducedControls, newOptions);
  }
  record(controls, options = null) {
    const reducedControls = this._reduceControls(controls);
    return new FormRecord(reducedControls, options);
  }
  control(formState, validatorOrOpts, asyncValidator) {
    let newOptions = {};
    if (!this.useNonNullable) {
      return new FormControl(formState, validatorOrOpts, asyncValidator);
    }
    if (isAbstractControlOptions(validatorOrOpts)) {
      newOptions = validatorOrOpts;
    } else {
      newOptions.validators = validatorOrOpts;
      newOptions.asyncValidators = asyncValidator;
    }
    return new FormControl(formState, __spreadProps(__spreadValues({}, newOptions), {
      nonNullable: true
    }));
  }
  array(controls, validatorOrOpts, asyncValidator) {
    const createdControls = controls.map((c) => this._createControl(c));
    return new FormArray(createdControls, validatorOrOpts, asyncValidator);
  }
  _reduceControls(controls) {
    const createdControls = {};
    Object.keys(controls).forEach((controlName) => {
      createdControls[controlName] = this._createControl(controls[controlName]);
    });
    return createdControls;
  }
  _createControl(controls) {
    if (controls instanceof FormControl) {
      return controls;
    } else if (controls instanceof AbstractControl) {
      return controls;
    } else if (Array.isArray(controls)) {
      const value = controls[0];
      const validator = controls.length > 1 ? controls[1] : null;
      const asyncValidator = controls.length > 2 ? controls[2] : null;
      return this.control(value, validator, asyncValidator);
    } else {
      return this.control(controls);
    }
  }
  static ɵfac = function FormBuilder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormBuilder)();
  };
  static ɵprov = ɵɵdefineInjectable({
    token: _FormBuilder,
    factory: _FormBuilder.ɵfac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormBuilder, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var NonNullableFormBuilder = class _NonNullableFormBuilder {
  static ɵfac = function NonNullableFormBuilder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NonNullableFormBuilder)();
  };
  static ɵprov = ɵɵdefineInjectable({
    token: _NonNullableFormBuilder,
    factory: () => (() => inject(FormBuilder).nonNullable)(),
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NonNullableFormBuilder, [{
    type: Injectable,
    args: [{
      providedIn: "root",
      useFactory: () => inject(FormBuilder).nonNullable
    }]
  }], null, null);
})();
var UntypedFormBuilder = class _UntypedFormBuilder extends FormBuilder {
  group(controlsConfig, options = null) {
    return super.group(controlsConfig, options);
  }
  control(formState, validatorOrOpts, asyncValidator) {
    return super.control(formState, validatorOrOpts, asyncValidator);
  }
  array(controlsConfig, validatorOrOpts, asyncValidator) {
    return super.array(controlsConfig, validatorOrOpts, asyncValidator);
  }
  static ɵfac = /* @__PURE__ */ (() => {
    let ɵUntypedFormBuilder_BaseFactory;
    return function UntypedFormBuilder_Factory(__ngFactoryType__) {
      return (ɵUntypedFormBuilder_BaseFactory || (ɵUntypedFormBuilder_BaseFactory = ɵɵgetInheritedFactory(_UntypedFormBuilder)))(__ngFactoryType__ || _UntypedFormBuilder);
    };
  })();
  static ɵprov = ɵɵdefineInjectable({
    token: _UntypedFormBuilder,
    factory: _UntypedFormBuilder.ɵfac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UntypedFormBuilder, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var FormsModule = class _FormsModule {
  static withConfig(opts) {
    return {
      ngModule: _FormsModule,
      providers: [{
        provide: CALL_SET_DISABLED_STATE,
        useValue: opts.callSetDisabledState ?? setDisabledStateDefault
      }]
    };
  }
  static ɵfac = function FormsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormsModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _FormsModule,
    declarations: [NgModel, NgModelGroup, NgForm],
    exports: [ɵInternalFormsSharedModule, NgModel, NgModelGroup, NgForm]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [ɵInternalFormsSharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormsModule, [{
    type: NgModule,
    args: [{
      declarations: TEMPLATE_DRIVEN_DIRECTIVES,
      exports: [ɵInternalFormsSharedModule, TEMPLATE_DRIVEN_DIRECTIVES]
    }]
  }], null, null);
})();
var ReactiveFormsModule = class _ReactiveFormsModule {
  static withConfig(opts) {
    return {
      ngModule: _ReactiveFormsModule,
      providers: [{
        provide: NG_MODEL_WITH_FORM_CONTROL_WARNING,
        useValue: opts.warnOnNgModelWithFormControl ?? "always"
      }, {
        provide: CALL_SET_DISABLED_STATE,
        useValue: opts.callSetDisabledState ?? setDisabledStateDefault
      }]
    };
  }
  static ɵfac = function ReactiveFormsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReactiveFormsModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _ReactiveFormsModule,
    declarations: [FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName],
    exports: [ɵInternalFormsSharedModule, FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [ɵInternalFormsSharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReactiveFormsModule, [{
    type: NgModule,
    args: [{
      declarations: [REACTIVE_DRIVEN_DIRECTIVES],
      exports: [ɵInternalFormsSharedModule, REACTIVE_DRIVEN_DIRECTIVES]
    }]
  }], null, null);
})();

// ../../node_modules/@docgeni/template/fesm2022/docgeni-template.mjs
var _c0 = ["*"];
var _forTrack0 = ($index, $item) => $item.id;
function TableOfContentsComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵdomElementStart(0, "li")(1, "a", 2);
    ɵɵdomListener("click", function TableOfContentsComponent_For_3_Template_a_click_1_listener($event) {
      const link_r2 = ɵɵrestoreView(_r1).$implicit;
      const ctx_r2 = ɵɵnextContext();
      return ɵɵresetView(ctx_r2.onLinkClick($event, link_r2));
    });
    ɵɵtext(2);
    ɵɵdomElementEnd()();
  }
  if (rf & 2) {
    const link_r2 = ctx.$implicit;
    const ctx_r2 = ɵɵnextContext();
    ɵɵclassMap(ɵɵinterpolate1("dg-level-", link_r2.type));
    ɵɵattribute("data-level", link_r2.level - ctx_r2.tocService.highestLevel + 1);
    ɵɵadvance();
    ɵɵclassProp("active", link_r2 === ctx_r2.activeLink);
    ɵɵdomProperty("href", ctx_r2.rootUrl + "#" + link_r2.id, ɵɵsanitizeUrl);
    ɵɵattribute("data-level", link_r2.level - ctx_r2.tocService.highestLevel + 1);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", link_r2.name, " ");
  }
}
var _c1 = (a0) => ({
  active: a0
});
function LocalesSelectorComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "button", 0);
    ɵɵelement(1, "dg-icon", 2);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("ngClass", ɵɵpureFunction1(1, _c1, !!ctx_r0.isDropdownOpen));
  }
}
function LocalesSelectorComponent_Conditional_1_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 5);
    ɵɵlistener("click", function LocalesSelectorComponent_Conditional_1_For_3_Template_div_click_0_listener() {
      const item_r3 = ɵɵrestoreView(_r2).$implicit;
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.selectLocale(item_r3.key));
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(2, _c1, item_r3.key === ctx_r0.locale));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", item_r3.name, " ");
  }
}
function LocalesSelectorComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 1)(1, "div", 3);
    ɵɵrepeaterCreate(2, LocalesSelectorComponent_Conditional_1_For_3_Template, 2, 4, "div", 4, ɵɵrepeaterTrackByIdentity);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵrepeater(ctx_r0.global.config.locales);
  }
}
var _c2 = ["logo"];
function LogoComponent_ng_template_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "img", 2);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵproperty("src", ctx_r0.global.config.logoUrl, ɵɵsanitizeUrl);
  }
}
function LogoComponent_ng_template_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "svg", 3)(1, "style", 4);
    ɵɵtext(2, " .st0 { fill: #00cc05; } .st1 { fill: #ffda00; } .st2 { fill: #246eff; } .st3 { fill: #004ab5; } .st4 { fill: #ff5050; } ");
    ɵɵelementEnd();
    ɵɵelementStart(3, "g");
    ɵɵelement(4, "path", 5)(5, "path", 6);
    ɵɵelementStart(6, "g");
    ɵɵelement(7, "path", 7);
    ɵɵelementEnd();
    ɵɵelement(8, "path", 8)(9, "path", 9);
    ɵɵelementEnd()();
  }
}
function LogoComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵconditionalCreate(0, LogoComponent_ng_template_0_Conditional_0_Template, 1, 1, "img", 2)(1, LogoComponent_ng_template_0_Conditional_1_Template, 10, 0, ":svg:svg", 3);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵconditional(ctx_r0.global.config.logoUrl ? 0 : 1);
  }
}
function LogoComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "svg", 3)(1, "style", 4);
    ɵɵtext(2, " .st0 { fill: #00cc05; } .st1 { fill: #ffda00; } .st2 { fill: #246eff; } .st3 { fill: #004ab5; } .st4 { fill: #ff5050; } ");
    ɵɵelementEnd();
    ɵɵelementStart(3, "g");
    ɵɵelement(4, "path", 5)(5, "path", 6);
    ɵɵelementStart(6, "g");
    ɵɵelement(7, "path", 7);
    ɵɵelementEnd();
    ɵɵelement(8, "path", 8)(9, "path", 9);
    ɵɵelementEnd()();
  }
}
function _forTrack1($index, $item) {
  return this.searchService.trackByFn($index, $item);
}
function SearchComponent_Conditional_4_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtext(0);
  }
  if (rf & 2) {
    const item_r2 = ɵɵnextContext().$implicit;
    ɵɵtextInterpolate1(" ", item_r2.parent.title, " > ");
  }
}
function SearchComponent_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "a", 7);
    ɵɵlistener("click", function SearchComponent_Conditional_4_For_2_Template_a_click_0_listener($event) {
      const item_r2 = ɵɵrestoreView(_r1).$implicit;
      const ctx_r2 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r2.toRoute($event, item_r2));
    });
    ɵɵconditionalCreate(1, SearchComponent_Conditional_4_For_2_Conditional_1_Template, 1, 1);
    ɵɵelement(2, "span", 8);
    ɵɵpipe(3, "highlight");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = ɵɵnextContext(2);
    ɵɵproperty("href", item_r2.path, ɵɵsanitizeUrl);
    ɵɵadvance();
    ɵɵconditional(item_r2.parent ? 1 : -1);
    ɵɵadvance();
    ɵɵproperty("innerHtml", ɵɵpipeBind2(3, 3, ctx_r2.searchText, item_r2.title), ɵɵsanitizeHtml);
  }
}
function SearchComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-icon", 6);
  }
}
function SearchComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 4);
    ɵɵrepeaterCreate(1, SearchComponent_Conditional_4_For_2_Template, 4, 6, "a", 5, _forTrack1, true);
    ɵɵconditionalCreate(3, SearchComponent_Conditional_4_Conditional_3_Template, 1, 0, "dg-icon", 6);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext();
    ɵɵclassProp("is-searching", ctx_r2.hasSearchText && ctx_r2.isFocus)("result-empty", ctx_r2.searchService.result.length === 0);
    ɵɵadvance();
    ɵɵrepeater(ctx_r2.searchService.result);
    ɵɵadvance(2);
    ɵɵconditional(ctx_r2.hasSearchText && ctx_r2.searchService.result.length === 0 ? 3 : -1);
  }
}
var _c3 = () => ["/"];
var _c4 = (a0) => ({
  $implicit: a0
});
var _c5 = (a0) => ({
  exact: a0
});
var _c6 = (a0) => [a0];
function SidebarComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 7);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵtextInterpolate(ctx_r0.global.config.description);
  }
}
function SidebarComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 3);
    ɵɵelement(1, "dg-logo");
    ɵɵelementStart(2, "a", 6);
    ɵɵtext(3);
    ɵɵelementEnd();
    ɵɵconditionalCreate(4, SidebarComponent_Conditional_0_Conditional_4_Template, 2, 1, "span", 7);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("routerLink", ɵɵpureFunction0(3, _c3));
    ɵɵadvance();
    ɵɵtextInterpolate(ctx_r0.global.config.title);
    ɵɵadvance();
    ɵɵconditional(ctx_r0.global.config.description ? 4 : -1);
  }
}
function SidebarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-search");
  }
}
function SidebarComponent_For_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0);
  }
}
function SidebarComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0, 5);
    ɵɵtemplate(1, SidebarComponent_For_6_ng_container_1_Template, 1, 0, "ng-container", 8);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const menu_r2 = ctx.$implicit;
    ɵɵnextContext();
    const navTemplate_r3 = ɵɵreference(10);
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", navTemplate_r3)("ngTemplateOutletContext", ɵɵpureFunction1(2, _c4, menu_r2));
  }
}
function SidebarComponent_Conditional_7_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0);
  }
}
function SidebarComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, SidebarComponent_Conditional_7_ng_container_0_Template, 1, 0, "ng-container", 9);
  }
  if (rf & 2) {
    ɵɵnextContext();
    const changeLanguageTemplate_r4 = ɵɵreference(12);
    ɵɵproperty("ngTemplateOutlet", changeLanguageTemplate_r4);
  }
}
function SidebarComponent_ng_template_9_Conditional_0_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 13);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const menu_r6 = ɵɵnextContext(3).$implicit;
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", menu_r6.title, " ");
  }
}
function SidebarComponent_ng_template_9_Conditional_0_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 14);
    ɵɵelement(1, "dg-icon", 16);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    ɵɵadvance();
    ɵɵproperty("iconName", "angleRight");
  }
}
function SidebarComponent_ng_template_9_Conditional_0_Conditional_0_For_6_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0);
  }
}
function SidebarComponent_ng_template_9_Conditional_0_Conditional_0_For_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, SidebarComponent_ng_template_9_Conditional_0_Conditional_0_For_6_ng_container_0_Template, 1, 0, "ng-container", 8);
  }
  if (rf & 2) {
    const menu_r7 = ctx.$implicit;
    ɵɵnextContext(4);
    const navTemplate_r3 = ɵɵreference(10);
    ɵɵproperty("ngTemplateOutlet", navTemplate_r3)("ngTemplateOutletContext", ɵɵpureFunction1(2, _c4, menu_r7));
  }
}
function SidebarComponent_ng_template_9_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 11)(1, "div", 12);
    ɵɵlistener("click", function SidebarComponent_ng_template_9_Conditional_0_Conditional_0_Template_div_click_1_listener() {
      ɵɵrestoreView(_r5);
      const menu_r6 = ɵɵnextContext(2).$implicit;
      const ctx_r0 = ɵɵnextContext();
      return ɵɵresetView(ctx_r0.toggle(menu_r6));
    });
    ɵɵconditionalCreate(2, SidebarComponent_ng_template_9_Conditional_0_Conditional_0_Conditional_2_Template, 2, 1, "div", 13);
    ɵɵconditionalCreate(3, SidebarComponent_ng_template_9_Conditional_0_Conditional_0_Conditional_3_Template, 2, 1, "div", 14);
    ɵɵelementEnd();
    ɵɵelementStart(4, "div", 15);
    ɵɵrepeaterCreate(5, SidebarComponent_ng_template_9_Conditional_0_Conditional_0_For_6_Template, 1, 4, "ng-container", null, ɵɵrepeaterTrackByIdentity);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const menu_r6 = ɵɵnextContext(2).$implicit;
    const ctx_r0 = ɵɵnextContext();
    ɵɵclassProp("menu-group--open", ctx_r0.menuDisplayMap.get(menu_r6));
    ɵɵadvance(2);
    ɵɵconditional(menu_r6.title ? 2 : -1);
    ɵɵadvance();
    ɵɵconditional(menu_r6.items && menu_r6.items.length ? 3 : -1);
    ɵɵadvance(2);
    ɵɵrepeater(menu_r6.items);
  }
}
function SidebarComponent_ng_template_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵconditionalCreate(0, SidebarComponent_ng_template_9_Conditional_0_Conditional_0_Template, 7, 4, "div", 10);
  }
  if (rf & 2) {
    const menu_r6 = ɵɵnextContext().$implicit;
    ɵɵconditional(menu_r6.items.length > 0 ? 0 : -1);
  }
}
function SidebarComponent_ng_template_9_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 5)(1, "a", 17);
    ɵɵelement(2, "dg-icon", 18);
    ɵɵtext(3);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const menu_r6 = ɵɵnextContext(2).$implicit;
    ɵɵadvance();
    ɵɵproperty("href", ɵɵinterpolate(menu_r6.path), ɵɵsanitizeUrl);
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", menu_r6.title, " ");
  }
}
function SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 22);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const menu_r6 = ɵɵnextContext(3).$implicit;
    ɵɵadvance();
    ɵɵtextInterpolate(menu_r6.subtitle);
  }
}
function SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "dg-label", 24);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const menu_r6 = ɵɵnextContext(3).$implicit;
    ɵɵproperty("labelType", menu_r6.label.color);
    ɵɵadvance();
    ɵɵtextInterpolate(menu_r6.label.text);
  }
}
function SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-toc", 25);
  }
}
function SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 19, 2)(2, "a", 20)(3, "div", 21);
    ɵɵtext(4);
    ɵɵconditionalCreate(5, SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Conditional_5_Template, 2, 1, "span", 22);
    ɵɵelementEnd();
    ɵɵelementStart(6, "div", 23);
    ɵɵconditionalCreate(7, SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Conditional_7_Template, 2, 2, "dg-label", 24);
    ɵɵelementEnd()()();
    ɵɵconditionalCreate(8, SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Conditional_8_Template, 1, 0, "dg-toc", 25);
  }
  if (rf & 2) {
    const routerLinkActive_r8 = ɵɵreference(1);
    const menu_r6 = ɵɵnextContext(2).$implicit;
    ɵɵproperty("routerLinkActiveOptions", ɵɵpureFunction1(6, _c5, !menu_r6.examples));
    ɵɵadvance(2);
    ɵɵproperty("routerLink", ɵɵpureFunction1(8, _c6, "./" + menu_r6.path));
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", menu_r6.title, " ");
    ɵɵadvance();
    ɵɵconditional(menu_r6.subtitle ? 5 : -1);
    ɵɵadvance(2);
    ɵɵconditional(menu_r6.label ? 7 : -1);
    ɵɵadvance();
    ɵɵconditional(menu_r6.toc === "menu" && routerLinkActive_r8.isActive ? 8 : -1);
  }
}
function SidebarComponent_ng_template_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵconditionalCreate(0, SidebarComponent_ng_template_9_Conditional_1_Conditional_0_Template, 4, 3, "div", 5)(1, SidebarComponent_ng_template_9_Conditional_1_Conditional_1_Template, 9, 10);
  }
  if (rf & 2) {
    const menu_r6 = ɵɵnextContext().$implicit;
    ɵɵconditional(menu_r6.isExternal ? 0 : 1);
  }
}
function SidebarComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵconditionalCreate(0, SidebarComponent_ng_template_9_Conditional_0_Template, 1, 1)(1, SidebarComponent_ng_template_9_Conditional_1_Template, 2, 1);
  }
  if (rf & 2) {
    const menu_r6 = ctx.$implicit;
    ɵɵconditional(menu_r6.items ? 0 : 1);
  }
}
function SidebarComponent_ng_template_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 26)(1, "div", 27);
    ɵɵelement(2, "dg-locales-selector");
    ɵɵelementEnd()();
  }
}
function SidebarComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵconditionalCreate(0, SidebarComponent_ng_template_11_Conditional_0_Template, 3, 0, "div", 26);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵconditional(ctx_r0.global.config.locales && ctx_r0.global.config.locales.length > 1 ? 0 : -1);
  }
}
function ChannelComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-sidebar", 0)(1, "router-outlet");
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("menus", ctx_r0.menus());
  }
}
function DocHeaderComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "a", 4);
    ɵɵlistener("click", function DocHeaderComponent_Conditional_1_Template_a_click_0_listener($event) {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.toggleSidebar($event));
    });
    ɵɵelement(1, "dg-icon", 5);
    ɵɵelementEnd();
  }
}
function DocHeaderComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 3);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵtextInterpolate(ctx_r1.subtitle);
  }
}
function ExampleRendererComponent_Conditional_0_ng_template_0_Template(rf, ctx) {
}
function ExampleRendererComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, ExampleRendererComponent_Conditional_0_ng_template_0_Template, 0, 0, "ng-template", 0);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("ngComponentOutlet", ctx_r0.componentType());
  }
}
var _c7 = ["codeContent"];
var _c8 = (a0) => ({
  "dg-sources-show": a0
});
var _forTrack2 = ($index, $item) => $item.name;
function ExampleViewerComponent_Conditional_0_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "a", 17);
    ɵɵlistener("click", function ExampleViewerComponent_Conditional_0_For_16_Template_a_click_0_listener() {
      const tab_r4 = ɵɵrestoreView(_r3).$implicit;
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1.selectExampleTab(tab_r4));
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const tab_r4 = ctx.$implicit;
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(2, _c1, tab_r4 === ctx_r1.selectedTab));
    ɵɵadvance();
    ɵɵtextInterpolate(tab_r4.name);
  }
}
function ExampleViewerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "span", 3);
    ɵɵtext(3);
    ɵɵelementEnd()();
    ɵɵelement(4, "div", 4);
    ɵɵelementStart(5, "div", 5);
    ɵɵelement(6, "a", 6);
    ɵɵelementStart(7, "a", 7);
    ɵɵlistener("click", function ExampleViewerComponent_Conditional_0_Template_a_click_7_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.toggleSource());
    });
    ɵɵelement(8, "dg-icon", 8);
    ɵɵelementEnd();
    ɵɵelementStart(9, "a", 9);
    ɵɵelement(10, "dg-icon", 10);
    ɵɵelementEnd();
    ɵɵelementStart(11, "a", 11);
    ɵɵlistener("click", function ExampleViewerComponent_Conditional_0_Template_a_click_11_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.openStackBlitz());
    });
    ɵɵelement(12, "dg-icon", 12);
    ɵɵelementEnd()();
    ɵɵelementStart(13, "div", 13)(14, "div", 14);
    ɵɵrepeaterCreate(15, ExampleViewerComponent_Conditional_0_For_16_Template, 2, 4, "a", 15, _forTrack2);
    ɵɵelementEnd();
    ɵɵelement(17, "pre", 16, 0);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const sourceCode_r5 = ɵɵreference(18);
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(3);
    ɵɵtextInterpolate(ctx_r1.example().title);
    ɵɵadvance();
    ɵɵclassMap(ctx_r1.example().className);
    ɵɵstyleProp("background", ctx_r1.example().background);
    ɵɵclassProp("dg-example-viewer-compact", ctx_r1.example().compact);
    ɵɵproperty("exampleModuleType", ctx_r1.exampleModuleType)("exampleComponentType", ctx_r1.exampleComponentType);
    ɵɵadvance();
    ɵɵproperty("title", ɵɵinterpolate(ctx_r1.example().title));
    ɵɵadvance();
    ɵɵproperty("dgCopy", sourceCode_r5 == null ? null : sourceCode_r5.textContent());
    ɵɵadvance(3);
    ɵɵproperty("href", "~examples/" + ctx_r1.name(), ɵɵsanitizeUrl);
    ɵɵadvance(4);
    ɵɵproperty("ngClass", ɵɵpureFunction1(15, _c8, ctx_r1.showSource));
    ɵɵadvance(2);
    ɵɵrepeater(ctx_r1.exampleTabs);
    ɵɵadvance(2);
    ɵɵproperty("url", ctx_r1.selectedTab.path);
  }
}
function DocMetaComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 2);
    ɵɵelement(1, "img", 4);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    ɵɵproperty("title", item_r1);
    ɵɵadvance();
    ɵɵproperty("src", ɵɵinterpolate1("https://avatars.githubusercontent.com/", item_r1), ɵɵsanitizeUrl);
  }
}
function DocMetaComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 3);
    ɵɵtext(1);
    ɵɵpipe(2, "slice");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ɵɵpipeBind2(2, 1, ctx_r1.contributors(), 3).length, " ");
  }
}
function DocMetaComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 0);
    ɵɵrepeaterCreate(1, DocMetaComponent_Conditional_0_For_2_Template, 2, 3, "div", 2, ɵɵrepeaterTrackByIdentity);
    ɵɵpipe(3, "slice");
    ɵɵconditionalCreate(4, DocMetaComponent_Conditional_0_Conditional_4_Template, 3, 4, "div", 3);
    ɵɵpipe(5, "slice");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵrepeater(ɵɵpipeBind3(3, 1, ctx_r1.contributors(), 0, 3));
    ɵɵadvance(3);
    ɵɵconditional(ɵɵpipeBind2(5, 5, ctx_r1.contributors(), 3).length ? 4 : -1);
  }
}
function DocMetaComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 1);
    ɵɵtext(1);
    ɵɵpipe(2, "dgTranslate");
    ɵɵpipe(3, "date");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵtextInterpolate2(" ", ɵɵpipeBind1(2, 2, "LAST_UPDATED_TIME"), " ", ɵɵpipeBind2(3, 4, ctx_r1.lastUpdatedTime(), "yyyy/MM/dd"), " ");
  }
}
function DocPagesLinksComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 0)(1, "a", 1)(2, "div", 2);
    ɵɵelement(3, "dg-icon", 3);
    ɵɵelementEnd();
    ɵɵelementStart(4, "div")(5, "div", 4);
    ɵɵtext(6);
    ɵɵpipe(7, "dgTranslate");
    ɵɵelementEnd();
    ɵɵelementStart(8, "div", 5);
    ɵɵtext(9);
    ɵɵelementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("routerLink", ɵɵpureFunction1(5, _c6, ctx_r0.preRouterLink));
    ɵɵadvance(5);
    ɵɵtextInterpolate1(" ", ɵɵpipeBind1(7, 3, "PRE_PAGE"), " ");
    ɵɵadvance(3);
    ɵɵtextInterpolate1(" ", ctx_r0.docPages.pre.title, " ");
  }
}
function DocPagesLinksComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 0)(1, "a", 1)(2, "div", 2);
    ɵɵelement(3, "dg-icon", 6);
    ɵɵelementEnd();
    ɵɵelementStart(4, "div")(5, "div", 4);
    ɵɵtext(6);
    ɵɵpipe(7, "dgTranslate");
    ɵɵelementEnd();
    ɵɵelementStart(8, "div", 5);
    ɵɵtext(9);
    ɵɵelementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("routerLink", ɵɵpureFunction1(5, _c6, ctx_r0.nextRouterLink));
    ɵɵadvance(5);
    ɵɵtextInterpolate1(" ", ɵɵpipeBind1(7, 3, "NEXT_PAGE"), " ");
    ɵɵadvance(3);
    ɵɵtextInterpolate1(" ", ctx_r0.docPages.next.title, " ");
  }
}
var _c9 = () => ["./overview"];
var _c10 = () => ["./examples"];
var _c11 = () => ["./api"];
function ComponentViewerComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "a", 3);
    ɵɵtext(1);
    ɵɵpipe(2, "dgTranslate");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    ɵɵproperty("routerLink", ɵɵpureFunction0(4, _c9));
    ɵɵadvance();
    ɵɵtextInterpolate(ɵɵpipeBind1(2, 2, "OVERVIEW"));
  }
}
function ComponentViewerComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "a", 3);
    ɵɵtext(1);
    ɵɵpipe(2, "dgTranslate");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    ɵɵproperty("routerLink", ɵɵpureFunction0(4, _c10));
    ɵɵadvance();
    ɵɵtextInterpolate(ɵɵpipeBind1(2, 2, "EXAMPLES"));
  }
}
function ComponentViewerComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "a", 3);
    ɵɵtext(1, "API");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    ɵɵproperty("routerLink", ɵɵpureFunction0(1, _c11));
  }
}
function ComponentViewerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-doc-header", 1);
    ɵɵelementStart(1, "div", 2);
    ɵɵconditionalCreate(2, ComponentViewerComponent_Conditional_0_Conditional_2_Template, 3, 5, "a", 3);
    ɵɵconditionalCreate(3, ComponentViewerComponent_Conditional_0_Conditional_3_Template, 3, 5, "a", 3);
    ɵɵconditionalCreate(4, ComponentViewerComponent_Conditional_0_Conditional_4_Template, 2, 2, "a", 3);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("title", ctx_r0.docItem().title)("subtitle", ctx_r0.docItem().subtitle);
    ɵɵadvance(2);
    ɵɵconditional(ctx_r0.docItem().overview ? 2 : -1);
    ɵɵadvance();
    ɵɵconditional(ctx_r0.docItem().examples.length > 0 ? 3 : -1);
    ɵɵadvance();
    ɵɵconditional(ctx_r0.docItem().api ? 4 : -1);
  }
}
var _c12 = ["toc"];
function DocViewerComponent_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-component-viewer", 1);
  }
  if (rf & 2) {
    const docItem_r1 = ɵɵnextContext();
    ɵɵproperty("docItem", docItem_r1);
  }
}
function DocViewerComponent_Conditional_0_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-doc-pages-links", 7);
  }
  if (rf & 2) {
    ɵɵproperty("docPages", ctx);
  }
}
function DocViewerComponent_Conditional_0_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-toc");
  }
}
function DocViewerComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 2)(1, "div", 4);
    ɵɵelement(2, "dg-doc-header", 5)(3, "dg-content-viewer", 6);
    ɵɵpipe(4, "dgAssetsContentPath");
    ɵɵconditionalCreate(5, DocViewerComponent_Conditional_0_Conditional_2_Conditional_5_Template, 1, 1, "dg-doc-pages-links", 7);
    ɵɵpipe(6, "async");
    ɵɵelement(7, "dg-doc-meta", 8);
    ɵɵelementEnd();
    ɵɵconditionalCreate(8, DocViewerComponent_Conditional_0_Conditional_2_Conditional_8_Template, 1, 0, "dg-toc");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const docItem_r1 = ɵɵnextContext();
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("title", docItem_r1.title)("subtitle", docItem_r1.subtitle);
    ɵɵadvance();
    ɵɵproperty("url", ɵɵpipeBind1(4, 6, docItem_r1.contentPath));
    ɵɵadvance(2);
    ɵɵconditional((tmp_6_0 = ɵɵpipeBind1(6, 8, ctx_r1.docPages$)) ? 5 : -1, tmp_6_0);
    ɵɵadvance(2);
    ɵɵproperty("docItem", docItem_r1);
    ɵɵadvance();
    ɵɵconditional(ctx_r1.hasContentToc() ? 8 : -1);
  }
}
function DocViewerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵconditionalCreate(0, DocViewerComponent_Conditional_0_Conditional_0_Template, 1, 1, "dg-component-viewer", 1);
    ɵɵpipe(1, "dgIsComponentDoc");
    ɵɵconditionalBranchCreate(2, DocViewerComponent_Conditional_0_Conditional_2_Template, 9, 10, "div", 2);
    ɵɵelement(3, "div", 3)(4, "dg-footer");
  }
  if (rf & 2) {
    ɵɵconditional(ɵɵpipeBind1(1, 1, ctx) ? 0 : 2);
  }
}
function ComponentOverviewComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-toc", null, 0);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "div", 6);
  }
  if (rf & 2) {
    const apiDeclaration_r1 = ɵɵnextContext().$implicit;
    ɵɵproperty("innerHTML", apiDeclaration_r1.description, ɵɵsanitizeHtml);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_6_For_16_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "tr", 15)(1, "td", 16)(2, "label");
    ɵɵtext(3);
    ɵɵpipe(4, "dgPropertyName");
    ɵɵelementEnd()();
    ɵɵelementStart(5, "td", 17)(6, "label");
    ɵɵtext(7);
    ɵɵelementEnd()();
    ɵɵelementStart(8, "td", 18);
    ɵɵtext(9);
    ɵɵelementEnd();
    ɵɵelement(10, "td", 19);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const property_r2 = ctx.$implicit;
    ɵɵadvance(3);
    ɵɵtextInterpolate(ɵɵpipeBind1(4, 4, property_r2));
    ɵɵadvance(4);
    ɵɵtextInterpolate(property_r2.type);
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", property_r2.default || "-", " ");
    ɵɵadvance();
    ɵɵproperty("innerHTML", property_r2.description, ɵɵsanitizeHtml);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_6_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "tr")(1, "td", 20);
    ɵɵtext(2, "None");
    ɵɵelementEnd()();
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 7)(1, "div", 8);
    ɵɵtext(2, "Properties");
    ɵɵelementEnd();
    ɵɵelementStart(3, "table", 9)(4, "thead")(5, "tr", 10)(6, "th", 11);
    ɵɵtext(7, "Name");
    ɵɵelementEnd();
    ɵɵelementStart(8, "th", 12);
    ɵɵtext(9, "Type");
    ɵɵelementEnd();
    ɵɵelementStart(10, "th", 13);
    ɵɵtext(11, "Default");
    ɵɵelementEnd();
    ɵɵelementStart(12, "th", 14);
    ɵɵtext(13, "Description");
    ɵɵelementEnd()()();
    ɵɵelementStart(14, "tbody");
    ɵɵrepeaterCreate(15, ComponentApiComponent_Conditional_0_For_2_Conditional_6_For_16_Template, 11, 6, "tr", 15, _forTrack2);
    ɵɵconditionalCreate(17, ComponentApiComponent_Conditional_0_For_2_Conditional_6_Conditional_17_Template, 3, 0, "tr");
    ɵɵelementEnd()()();
  }
  if (rf & 2) {
    const apiDeclaration_r1 = ɵɵnextContext().$implicit;
    ɵɵadvance(15);
    ɵɵrepeater(apiDeclaration_r1.properties);
    ɵɵadvance(2);
    ɵɵconditional(!apiDeclaration_r1.properties || apiDeclaration_r1.properties.length === 0 ? 17 : -1);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_9_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 29);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r3 = ɵɵnextContext().$implicit;
    ɵɵadvance();
    ɵɵtextInterpolate(item_r3.description || item_r3.comment);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_9_For_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 30)(1, "span", 28);
    ɵɵtext(2);
    ɵɵelementEnd();
    ɵɵconditionalCreate(3, ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_9_For_1_Conditional_3_Template, 2, 1, "span", 29);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    ɵɵadvance(2);
    ɵɵtextInterpolate2("", item_r3.name, ": ", item_r3.type);
    ɵɵadvance();
    ɵɵconditional(item_r3.description || item_r3.comment ? 3 : -1);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵrepeaterCreate(0, ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_9_For_1_Template, 4, 3, "div", 30, _forTrack2);
  }
  if (rf & 2) {
    const method_r4 = ɵɵnextContext().$implicit;
    ɵɵrepeater(method_r4.parameters);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 26);
    ɵɵtext(1, "None");
    ɵɵelementEnd();
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "tr", 15)(1, "td", 16)(2, "label");
    ɵɵtext(3);
    ɵɵelementEnd()();
    ɵɵelementStart(4, "td", 17)(5, "div", 23)(6, "div", 24);
    ɵɵtext(7, "Parameters:");
    ɵɵelementEnd();
    ɵɵelementStart(8, "div", 25);
    ɵɵconditionalCreate(9, ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_9_Template, 2, 0)(10, ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Conditional_10_Template, 2, 0, "div", 26);
    ɵɵelementEnd()();
    ɵɵelementStart(11, "div", 23)(12, "div", 24);
    ɵɵtext(13, "Return:");
    ɵɵelementEnd();
    ɵɵelementStart(14, "div", 27)(15, "span", 28);
    ɵɵtext(16);
    ɵɵelementEnd();
    ɵɵelementStart(17, "span", 29);
    ɵɵtext(18);
    ɵɵelementEnd()()()();
    ɵɵelement(19, "td", 19);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const method_r4 = ctx.$implicit;
    ɵɵadvance(3);
    ɵɵtextInterpolate(method_r4.name);
    ɵɵadvance(6);
    ɵɵconditional(method_r4.parameters && method_r4.parameters.length ? 9 : 10);
    ɵɵadvance(7);
    ɵɵtextInterpolate(method_r4.returnValue == null ? null : method_r4.returnValue.type);
    ɵɵadvance(2);
    ɵɵtextInterpolate(method_r4.returnValue == null ? null : method_r4.returnValue.description);
    ɵɵadvance();
    ɵɵproperty("innerHTML", method_r4.description, ɵɵsanitizeHtml);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_7_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "tr")(1, "td", 31);
    ɵɵtext(2, "None");
    ɵɵelementEnd()();
  }
}
function ComponentApiComponent_Conditional_0_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 7)(1, "div", 8);
    ɵɵtext(2, "Methods");
    ɵɵelementEnd();
    ɵɵelementStart(3, "table", 21)(4, "thead")(5, "tr", 10)(6, "th", 11);
    ɵɵtext(7, "Name");
    ɵɵelementEnd();
    ɵɵelementStart(8, "th", 22);
    ɵɵtext(9, "Type");
    ɵɵelementEnd();
    ɵɵelementStart(10, "th", 14);
    ɵɵtext(11, "Description");
    ɵɵelementEnd()()();
    ɵɵelementStart(12, "tbody");
    ɵɵrepeaterCreate(13, ComponentApiComponent_Conditional_0_For_2_Conditional_7_For_14_Template, 20, 5, "tr", 15, _forTrack2);
    ɵɵconditionalCreate(15, ComponentApiComponent_Conditional_0_For_2_Conditional_7_Conditional_15_Template, 3, 0, "tr");
    ɵɵelementEnd()()();
  }
  if (rf & 2) {
    const apiDeclaration_r1 = ɵɵnextContext().$implicit;
    ɵɵadvance(13);
    ɵɵrepeater(apiDeclaration_r1.methods);
    ɵɵadvance(2);
    ɵɵconditional(!apiDeclaration_r1.methods || apiDeclaration_r1.methods.length === 0 ? 15 : -1);
  }
}
function ComponentApiComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 4)(1, "h1", 5);
    ɵɵtext(2);
    ɵɵelementEnd();
    ɵɵelementStart(3, "label");
    ɵɵtext(4);
    ɵɵelementEnd()();
    ɵɵconditionalCreate(5, ComponentApiComponent_Conditional_0_For_2_Conditional_5_Template, 1, 1, "div", 6);
    ɵɵconditionalCreate(6, ComponentApiComponent_Conditional_0_For_2_Conditional_6_Template, 18, 1, "div", 7);
    ɵɵconditionalCreate(7, ComponentApiComponent_Conditional_0_For_2_Conditional_7_Template, 16, 1, "div", 7);
  }
  if (rf & 2) {
    const apiDeclaration_r1 = ctx.$implicit;
    ɵɵadvance();
    ɵɵproperty("id", ɵɵinterpolate(apiDeclaration_r1.name));
    ɵɵadvance();
    ɵɵtextInterpolate(apiDeclaration_r1.name);
    ɵɵadvance();
    ɵɵclassMap(ɵɵinterpolate1("type-label dg-label ", apiDeclaration_r1.type));
    ɵɵadvance();
    ɵɵtextInterpolate(apiDeclaration_r1.type);
    ɵɵadvance();
    ɵɵconditional(apiDeclaration_r1.description ? 5 : -1);
    ɵɵadvance();
    ɵɵconditional(apiDeclaration_r1.properties && apiDeclaration_r1.properties.length ? 6 : -1);
    ɵɵadvance();
    ɵɵconditional(apiDeclaration_r1.methods && apiDeclaration_r1.methods.length ? 7 : -1);
  }
}
function ComponentApiComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 2);
    ɵɵrepeaterCreate(1, ComponentApiComponent_Conditional_0_For_2_Template, 8, 10, null, null, _forTrack2);
    ɵɵelementEnd();
    ɵɵelement(3, "dg-toc", 3, 0);
  }
  if (rf & 2) {
    const ctx_r4 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵrepeater(ctx_r4.apiDeclarations());
  }
}
function ComponentApiComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 1);
    ɵɵtext(1, "Loading...");
    ɵɵelementEnd();
  }
}
function ComponentExamplesComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-example-viewer", 0);
  }
  if (rf & 2) {
    const example_r1 = ctx.$implicit;
    ɵɵproperty("name", example_r1);
  }
}
var _forTrack3 = ($index, $item) => $item.text;
var _forTrack4 = ($index, $item) => $item.title;
function HomeComponent_Conditional_0_For_8_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "a", 7);
    ɵɵpipe(1, "dgHeroActionClass");
    ɵɵtext(2);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    ɵɵproperty("ngClass", ɵɵpipeBind1(1, 3, item_r1))("href", item_r1.link, ɵɵsanitizeUrl);
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", item_r1.text, " ");
  }
}
function HomeComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "img", 9);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵproperty("src", ctx_r1.bannerImgSrc, ɵɵsanitizeUrl);
  }
}
function HomeComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 0)(1, "div", 3)(2, "h1", 4);
    ɵɵtext(3);
    ɵɵelementEnd();
    ɵɵelementStart(4, "p", 5);
    ɵɵtext(5);
    ɵɵelementEnd();
    ɵɵelementStart(6, "div", 6);
    ɵɵrepeaterCreate(7, HomeComponent_Conditional_0_For_8_Template, 3, 5, "a", 7, _forTrack3);
    ɵɵelementEnd()();
    ɵɵelementStart(9, "div", 8);
    ɵɵconditionalCreate(10, HomeComponent_Conditional_0_Conditional_10_Template, 1, 1, "img", 9);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(3);
    ɵɵtextInterpolate(ctx_r1.global.homeMeta.hero.title);
    ɵɵadvance(2);
    ɵɵtextInterpolate(ctx_r1.global.homeMeta.hero.description);
    ɵɵadvance(2);
    ɵɵrepeater(ctx_r1.global.homeMeta.hero.actions);
    ɵɵadvance(2);
    ɵɵstyleProp("background-color", ctx_r1.global.homeMeta.hero.backgroundColor);
    ɵɵadvance();
    ɵɵconditional(ctx_r1.bannerImgSrc ? 10 : -1);
  }
}
function HomeComponent_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 10);
    ɵɵelement(1, "img", 11);
    ɵɵelementStart(2, "div", 12);
    ɵɵtext(3);
    ɵɵelementEnd();
    ɵɵelement(4, "div", 13);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    ɵɵadvance();
    ɵɵproperty("src", item_r3.icon, ɵɵsanitizeUrl);
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", item_r3.title, " ");
    ɵɵadvance();
    ɵɵproperty("innerHTML", item_r3.description, ɵɵsanitizeHtml);
  }
}
function HomeComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 1);
    ɵɵrepeaterCreate(1, HomeComponent_Conditional_1_For_2_Template, 5, 3, "div", 10, _forTrack4);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵrepeater(ctx_r1.global.homeMeta.features);
  }
}
function HomeComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 2);
    ɵɵelement(1, "dg-content-viewer", 14);
    ɵɵpipe(2, "dgAssetsContentPath");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("url", ɵɵpipeBind1(2, 1, ctx_r1.global.homeMeta.contentPath));
  }
}
var _c13 = (a0) => ({
  system: a0
});
function ThemesSelectorComponent_Conditional_2_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 5);
    ɵɵlistener("click", function ThemesSelectorComponent_Conditional_2_For_3_Template_div_click_0_listener() {
      const item_r2 = ɵɵrestoreView(_r1).$implicit;
      const ctx_r2 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r2.selectTheme(item_r2.key));
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = ɵɵnextContext(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(2, _c1, item_r2.key === ctx_r2.theme));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", item_r2.name, " ");
  }
}
function ThemesSelectorComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 2)(1, "div", 3);
    ɵɵrepeaterCreate(2, ThemesSelectorComponent_Conditional_2_For_3_Template, 2, 4, "div", 4, ɵɵrepeaterTrackByIdentity);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵrepeater(ctx_r2.themes);
  }
}
function NavbarComponent_For_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "a", 11);
    ɵɵtext(1);
    ɵɵelement(2, "dg-icon", 13);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const channel_r1 = ɵɵnextContext().$implicit;
    ɵɵproperty("href", ɵɵinterpolate(channel_r1.path), ɵɵsanitizeUrl);
    ɵɵadvance();
    ɵɵtextInterpolate1("", channel_r1.title, " ");
  }
}
function NavbarComponent_For_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "a", 12);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const channel_r1 = ɵɵnextContext().$implicit;
    ɵɵproperty("routerLink", channel_r1.path);
    ɵɵadvance();
    ɵɵtextInterpolate(channel_r1.title);
  }
}
function NavbarComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵconditionalCreate(0, NavbarComponent_For_11_Conditional_0_Template, 3, 3, "a", 11)(1, NavbarComponent_For_11_Conditional_1_Template, 2, 2, "a", 12);
  }
  if (rf & 2) {
    const channel_r1 = ctx.$implicit;
    ɵɵconditional(channel_r1.isExternal ? 0 : 1);
  }
}
function NavbarComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-search", 8);
  }
}
function NavbarComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-locales-selector", 9);
  }
}
function NavbarComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-themes-selector", 9);
  }
}
function NavbarComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "a", 10)(1, "button", 14);
    ɵɵelement(2, "dg-icon", 15);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵproperty("href", ɵɵinterpolate(ctx_r1.global.config.repoUrl), ɵɵsanitizeUrl);
  }
}
function ActualRootComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-navbar");
  }
}
function ActualRootComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "dg-sidebar", 0);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("menus", ctx_r0.navigationService.navs);
  }
}
var DocgeniBuiltInComponent = class _DocgeniBuiltInComponent {
  get hostElement() {
    return this.elementRef.nativeElement;
  }
  constructor(elementRef) {
    this.elementRef = elementRef;
    this.classes = [];
  }
  setAttribute(qualifiedName, value) {
    this.hostElement.setAttribute(qualifiedName, value);
  }
  updateHostClass(classes) {
    if (this.classes) {
      this.classes.forEach((className) => {
        if (!this.classes.includes(className)) {
          this.removeClass(className);
        }
      });
    }
    const newClasses = [];
    classes.forEach((className) => {
      if (className) {
        newClasses.push(className);
        if (!this.classes.includes(className)) {
          this.addClass(className);
        }
      }
    });
    this.classes = newClasses;
    return this;
  }
  addClass(className) {
    this.hostElement.classList.add(className);
  }
  removeClass(className) {
    this.hostElement.classList.remove(className);
  }
  static {
    this.ɵfac = function DocgeniBuiltInComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocgeniBuiltInComponent)(ɵɵdirectiveInject(ElementRef));
    };
  }
  static {
    this.ɵdir = ɵɵdefineDirective({
      type: _DocgeniBuiltInComponent
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocgeniBuiltInComponent, [{
    type: Directive
  }], () => [{
    type: ElementRef
  }], null);
})();
var DocgeniLabelComponent = class _DocgeniLabelComponent extends DocgeniBuiltInComponent {
  constructor(elementRef) {
    super(elementRef);
    this.type = input("primary", ...ngDevMode ? [{
      debugName: "type"
    }] : []);
    effect(() => {
      if (this.type()) {
        this.updateHostClass([`dg-label-${this.type()}`]);
      }
    });
  }
  ngOnInit() {
  }
  static {
    this.ɵfac = function DocgeniLabelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocgeniLabelComponent)(ɵɵdirectiveInject(ElementRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _DocgeniLabelComponent,
      selectors: [["label"]],
      hostAttrs: [1, "dg-label"],
      inputs: {
        type: [1, "type"]
      },
      standalone: false,
      features: [ɵɵInheritDefinitionFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function DocgeniLabelComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵprojectionDef();
          ɵɵprojection(0);
        }
      },
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocgeniLabelComponent, [{
    type: Component,
    args: [{
      selector: "label",
      host: {
        class: "dg-label"
      },
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: "<ng-content></ng-content>\n"
    }]
  }], () => [{
    type: ElementRef
  }], {
    type: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "type",
        required: false
      }]
    }]
  });
})();
var label = {
  selector: "label",
  component: DocgeniLabelComponent
};
var DocgeniAlertComponent = class _DocgeniAlertComponent extends DocgeniBuiltInComponent {
  constructor(elementRef) {
    super(elementRef);
    this.type = input("info", ...ngDevMode ? [{
      debugName: "type"
    }] : []);
    effect(() => {
      if (this.type()) {
        this.updateHostClass([`dg-alert-${this.type()}`]);
      }
    });
  }
  ngOnInit() {
  }
  static {
    this.ɵfac = function DocgeniAlertComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocgeniAlertComponent)(ɵɵdirectiveInject(ElementRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _DocgeniAlertComponent,
      selectors: [["alert"]],
      hostAttrs: [1, "dg-alert"],
      inputs: {
        type: [1, "type"]
      },
      standalone: false,
      features: [ɵɵInheritDefinitionFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function DocgeniAlertComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵprojectionDef();
          ɵɵprojection(0);
        }
      },
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocgeniAlertComponent, [{
    type: Component,
    args: [{
      selector: "alert",
      host: {
        class: "dg-alert"
      },
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: "<ng-content></ng-content>\n"
    }]
  }], () => [{
    type: ElementRef
  }], {
    type: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "type",
        required: false
      }]
    }]
  });
})();
var alert = {
  selector: "alert",
  component: DocgeniAlertComponent
};
var builtInComponents;
function setBuiltInComponents(components) {
  builtInComponents = components || [];
}
function getBuiltInComponents() {
  return builtInComponents;
}
function addBuiltInComponents(components) {
  builtInComponents = builtInComponents ? builtInComponents.concat(components) : components;
}
function loadBuiltInComponents() {
  setBuiltInComponents([label, alert]);
}
var DocgeniBuiltInModule = class _DocgeniBuiltInModule {
  constructor() {
    loadBuiltInComponents();
  }
  static {
    this.ɵfac = function DocgeniBuiltInModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocgeniBuiltInModule)();
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _DocgeniBuiltInModule,
      declarations: [DocgeniLabelComponent, DocgeniAlertComponent],
      imports: [CommonModule]
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({
      imports: [CommonModule]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocgeniBuiltInModule, [{
    type: NgModule,
    args: [{
      declarations: [DocgeniLabelComponent, DocgeniAlertComponent],
      imports: [CommonModule],
      exports: [],
      providers: []
    }]
  }], () => [], null);
})();
var BUILT_IN_COMPONENTS = [label, alert];
var DocgeniTheme;
(function(DocgeniTheme2) {
  DocgeniTheme2["light"] = "light";
  DocgeniTheme2["dark"] = "dark";
  DocgeniTheme2["system"] = "system";
})(DocgeniTheme || (DocgeniTheme = {}));
function languageCompare(language1, language2) {
  return language1.toLocaleLowerCase().replace(/_/g, "-") === language2.toLocaleLowerCase().replace(/_/g, "-");
}
var CONFIG_TOKEN = new InjectionToken("DOC_SITE_CONFIG");
var DEFAULT_CONFIG = {
  title: "Docgeni",
  description: ""
};
var DOCGENI_LOCALE_KEY = "docgeni-locale";
var DOCGENI_MODE_KEY = "docgeni-mode";
var DOCGENI_THEME_KEY = "docgeni-theme";
var GlobalContext = class _GlobalContext {
  get isDefaultLocale() {
    return this.locale === this.config.defaultLocale;
  }
  constructor(config, http, document2, location2) {
    this.config = config;
    this.http = http;
    this.document = document2;
    this.location = location2;
    this.theme = signal(DocgeniTheme.light, ...ngDevMode ? [{
      debugName: "theme"
    }] : []);
    this.isDarkTheme = computed(() => {
      return this.theme() === DocgeniTheme.system && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches || this.theme() === DocgeniTheme.dark;
    }, ...ngDevMode ? [{
      debugName: "isDarkTheme"
    }] : []);
    this.setup();
  }
  getLocaleKey() {
    const localeKeyFromUrl = this.getLocalKeyFromUrl();
    if (localeKeyFromUrl) {
      return localeKeyFromUrl;
    } else {
      const cacheLocale = window.localStorage.getItem(DOCGENI_LOCALE_KEY) || window.navigator.language || "";
      const locale2 = (this.config.locales || []).find((locale3) => {
        return languageCompare(locale3.key, cacheLocale);
      });
      if (locale2) {
        return locale2.key;
      } else {
        return this.config.defaultLocale;
      }
    }
  }
  setup() {
    this.setLocale(this.getLocaleKey());
    this.setTheme(this.getTheme());
    const cacheMode = window.localStorage.getItem(DOCGENI_MODE_KEY);
    if (cacheMode && ["lite", "full"].includes(cacheMode)) {
      this.config.mode = cacheMode;
    }
    document.body.classList.add(`dg-mode-${this.config.mode}`, `dg-navbar-theme-${this.config.theme}`);
    if (this.config.repoUrl) {
      const pattern = /https:\/\/github.com\/([^\/]*)\/([^\/]*)/.exec(this.config.repoUrl);
      if (pattern && pattern.length === 3) {
        this.owner = pattern[1];
        this.repo = pattern[2];
      }
    }
  }
  getLocalKeyFromUrl() {
    const localeFromUrl = (this.config.locales || []).find((locale2) => {
      return this.location.path().startsWith(`/${locale2.key}`);
    });
    return localeFromUrl && localeFromUrl.key;
  }
  setLocale(locale2) {
    this.locale = locale2;
    window.localStorage.setItem(DOCGENI_LOCALE_KEY, locale2);
  }
  getTheme() {
    const cacheTheme = window.localStorage.getItem(DOCGENI_THEME_KEY);
    if (cacheTheme && [DocgeniTheme.light, DocgeniTheme.dark, DocgeniTheme.system].includes(cacheTheme)) {
      return cacheTheme;
    } else {
      return DocgeniTheme.light;
    }
  }
  setTheme(theme) {
    this.theme.set(theme);
    window.localStorage.setItem(DOCGENI_THEME_KEY, theme);
    if (this.isDarkTheme()) {
      document.documentElement.setAttribute("theme", DocgeniTheme.dark);
      document.documentElement.style.setProperty("color-scheme", "dark");
    } else {
      document.documentElement.removeAttribute("theme");
      document.documentElement.style.removeProperty("color-scheme");
    }
  }
  getNowTimestamp() {
    return (/* @__PURE__ */ new Date()).getTime();
  }
  initialize() {
    return new Promise((resolve, reject) => {
      this.http.get(`assets/content/navigations-${this.locale}.json?t=${this.getNowTimestamp()}`).subscribe({
        next: (response) => {
          this.homeMeta = response.homeMeta;
          this.navs = response.navs;
          this.docItems = this.sortDocItems(this.navs);
          resolve(response);
        },
        error: (error) => {
          reject(error);
        }
      });
    });
  }
  getAssetsContentPath(path) {
    return path.startsWith("/") ? `assets/content${path}` : `assets/content/${path}`;
  }
  sortDocItems(navs) {
    navs = navs.slice();
    const list2 = [];
    while (navs.length) {
      const item = navs.shift();
      if (item) {
        if (item.items) {
          item.items.forEach((child) => {
            child.ancestors = child.ancestors || [];
            child.ancestors.push(...item.ancestors || [], item);
          });
          navs.unshift(...item.items);
        } else if (!item.hidden) {
          list2.push(item);
        }
      }
    }
    return list2;
  }
  static {
    this.ɵfac = function GlobalContext_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GlobalContext)(ɵɵinject(CONFIG_TOKEN), ɵɵinject(HttpClient), ɵɵinject(DOCUMENT), ɵɵinject(Location));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _GlobalContext,
      factory: _GlobalContext.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlobalContext, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [CONFIG_TOKEN]
    }]
  }, {
    type: HttpClient
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: Location
  }], null);
})();
var NavigationService = class _NavigationService {
  get channel() {
    return this.channel$.value;
  }
  get docItem() {
    return this.docItem$.value;
  }
  get navs() {
    return this.global.navs;
  }
  get docItems() {
    return this.global.docItems;
  }
  constructor(global) {
    this.global = global;
    this.channel$ = new BehaviorSubject(null);
    this.docItem$ = new BehaviorSubject(null);
    this.docPages$ = new BehaviorSubject(null);
    this.showSidebar = false;
  }
  getChannels() {
    return this.navs;
  }
  getChannel(path) {
    return this.navs.find((nav) => {
      return nav.path === path;
    });
  }
  getDocItemByPath(path) {
    let index;
    if (this.channel) {
      if (this.channel.lib) {
        index = this.docItems.findIndex((docItem) => {
          return docItem.path === path && docItem.channelPath === this.channel.path && !!docItem.importSpecifier;
        });
      } else {
        index = this.docItems.findIndex((docItem) => {
          return docItem.path === path && docItem.channelPath === this.channel.path;
        });
      }
    } else {
      index = this.docItems.findIndex((docItem) => {
        return docItem.path === path && (this.global.config.mode === "lite" ? true : !docItem.channelPath);
      });
    }
    if (index > -1) {
      const preDocItem = index ? this.docItems[index - 1] : void 0;
      const nextDocItem = this.docItems.length - 1 === index ? void 0 : this.docItems[index + 1];
      this.docPages$.next({
        pre: preDocItem,
        next: nextDocItem
      });
    }
    return this.docItems[index];
  }
  selectChannelByPath(path) {
    const channel = this.getChannel(path);
    this.channel$.next(channel);
    return channel;
  }
  clearChannel() {
    this.channel$.next(null);
  }
  selectDocItem(path) {
    const docItem = this.getDocItemByPath(path);
    this.docItem$.next(docItem);
  }
  getChannelFirstDocItem() {
    if (this.channel && this.channel.items) {
      return this.searchFirstDocItem(this.channel.items);
    }
    return null;
  }
  searchFirstDocItem(items = this.navs) {
    let docItem;
    for (const nav of items) {
      if (this.isDocItem(nav)) {
        docItem = nav;
      } else {
        docItem = this.getNavFirstDocItem(nav);
      }
      if (docItem) {
        break;
      }
    }
    return docItem;
  }
  getNavFirstDocItem(nav) {
    let docItem;
    for (const item of nav.items) {
      if (item && this.isCategoryItem(item)) {
        docItem = this.getNavFirstDocItem(item);
      } else {
        docItem = item;
      }
      if (docItem) {
        break;
      }
    }
    return docItem;
  }
  toggleSidebar() {
    this.showSidebar = !this.showSidebar;
  }
  resetShowSidebar() {
    this.showSidebar = false;
  }
  isCategoryItem(category) {
    return category.items;
  }
  isDocItem(item) {
    return !item.items;
  }
  static {
    this.ɵfac = function NavigationService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NavigationService)(ɵɵinject(GlobalContext));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _NavigationService,
      factory: _NavigationService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavigationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: GlobalContext
  }], null);
})();
var ChannelResolver = class _ChannelResolver {
  constructor(navigationService) {
    this.navigationService = navigationService;
  }
  resolve(route) {
    const path = route.paramMap.get("channel");
    const channel = this.navigationService.getChannel(path);
    return channel;
  }
  static {
    this.ɵfac = function ChannelResolver_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChannelResolver)(ɵɵinject(NavigationService));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _ChannelResolver,
      factory: _ChannelResolver.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChannelResolver, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: NavigationService
  }], null);
})();
var ExampleLoader = class _ExampleLoader {
  static {
    this.ɵfac = function ExampleLoader_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExampleLoader)();
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _ExampleLoader,
      factory: _ExampleLoader.ɵfac
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExampleLoader, [{
    type: Injectable
  }], null, null);
})();
var PageTitleService = class _PageTitleService {
  get title() {
    return this.innerTitle;
  }
  set title(title) {
    this.innerTitle = title;
    if (title !== "") {
      title = `${title} - ${this.globalContext.config.title}`;
    } else {
      title = this.globalContext.config.title;
    }
    this.bodyTitle.setTitle(title);
  }
  constructor(bodyTitle, globalContext) {
    this.bodyTitle = bodyTitle;
    this.globalContext = globalContext;
    this.innerTitle = "";
  }
  static {
    this.ɵfac = function PageTitleService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PageTitleService)(ɵɵinject(Title), ɵɵinject(GlobalContext));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _PageTitleService,
      factory: _PageTitleService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PageTitleService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Title
  }, {
    type: GlobalContext
  }], null);
})();
var OFFSET$1 = 0;
var TocService = class _TocService {
  get links$() {
    return this.linksSubject$.asObservable();
  }
  get activeLink$() {
    return this.activeLinkSubject$.asObservable();
  }
  constructor(document2, global, viewportScroller) {
    this.document = document2;
    this.viewportScroller = viewportScroller;
    this.linksSubject$ = new BehaviorSubject([]);
    this.activeLinkSubject$ = new BehaviorSubject(null);
    this.destroyed$ = new Subject();
    this.links = toSignal(this.links$);
    if (global.config.mode === "lite") {
      OFFSET$1 = 0;
    }
    this.viewportScroller.setOffset([0, OFFSET$1]);
  }
  reset() {
    this.linksSubject$.next([]);
    this.activeLinkSubject$.next(null);
    this.highestLevel = 0;
    this.destroyed$.next(null);
    this.destroyed$.complete();
  }
  generateToc(docViewerContent, scrollContainer = ".dg-scroll-container") {
    const headers = Array.from(docViewerContent.querySelectorAll("h1, h2, h3, h4, dg-examples"));
    const links = [];
    headers.forEach((header) => {
      if (header.tagName === "DG-EXAMPLES") {
        const allExamples = header.querySelectorAll("example");
        const headerLevel2 = 2;
        allExamples.forEach((example) => {
          links.push({
            name: example.getAttribute("title"),
            type: "h2",
            top: example.getBoundingClientRect().top,
            id: example.getAttribute("name"),
            active: false,
            level: headerLevel2,
            element: example
          });
        });
        return;
      }
      const name = header.innerText.trim().replace(/^TocLink/, "");
      const {
        top
      } = header.getBoundingClientRect();
      const headerLevel = parseInt(header.tagName[1], 10);
      links.push({
        name,
        type: header.tagName.toLowerCase(),
        top,
        id: header.id,
        active: false,
        level: headerLevel,
        element: header
      });
      this.highestLevel = this.highestLevel && headerLevel > this.highestLevel ? this.highestLevel : headerLevel;
    });
    this.initializeScrollContainer(scrollContainer);
    this.linksSubject$.next(links);
  }
  initializeScrollContainer(scrollContainerSelector) {
    this.scrollContainer = scrollContainerSelector ? this.document.querySelectorAll(scrollContainerSelector)[0] : window;
    Promise.resolve().then(() => {
      if (this.scrollContainer) {
        fromEvent(this.scrollContainer, "scroll").pipe(takeUntil(this.destroyed$), debounceTime(10)).subscribe(() => this.onScroll());
      }
      this.onScroll();
    });
  }
  onScroll() {
    const scrollOffset = this.getScrollOffset();
    let activeItem;
    if (scrollOffset <= OFFSET$1 + 1) {
      activeItem = this.links()[0];
    } else {
      const itemOffset = this.links().find((link) => {
        return link.element.offsetTop >= scrollOffset;
      });
      if (itemOffset) {
        activeItem = itemOffset;
      } else {
        activeItem = this.links()[this.links().length - 1];
      }
    }
    this.activeLinkSubject$.next(activeItem || null);
  }
  scrollToAnchor(urlFragment) {
    if (this.scrollContainer) {
      if (this.scrollContainer === this.document.window) {
        this.viewportScroller.scrollToAnchor(urlFragment);
      } else {
        const link = this.links().find((link2) => {
          return link2.id === urlFragment;
        });
        if (link) {
          this.scrollContainer.scrollTop = link.element.offsetTop - 10;
        }
      }
    }
  }
  getScrollOffset() {
    if (this.scrollContainer) {
      if (typeof this.scrollContainer.scrollTop !== "undefined") {
        return this.scrollContainer.scrollTop + OFFSET$1;
      } else if (typeof this.scrollContainer.pageYOffset !== "undefined") {
        return this.scrollContainer.pageYOffset + OFFSET$1;
      }
      return 0;
    } else {
      return 0;
    }
  }
  static {
    this.ɵfac = function TocService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TocService)(ɵɵinject(DOCUMENT), ɵɵinject(GlobalContext), ɵɵinject(ViewportScroller));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _TocService,
      factory: _TocService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TocService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: GlobalContext
  }, {
    type: ViewportScroller
  }], null);
})();
var OFFSET = 60;
var TableOfContentsComponent = class _TableOfContentsComponent {
  constructor() {
    this.router = inject(Router);
    this.route = inject(ActivatedRoute);
    this.global = inject(GlobalContext);
    this.locationStrategy = inject(LocationStrategy);
    this.tocService = inject(TocService);
    this.container = input(".dg-scroll-container", ...ngDevMode ? [{
      debugName: "container"
    }] : []);
    this.links = [];
    this.rootUrl = this.locationStrategy.path(false);
    this.hideToc = signal(true, ...ngDevMode ? [{
      debugName: "hideToc"
    }] : []);
    this.destroyed = new Subject();
    this.urlFragment = "";
    if (this.global.config.mode === "lite") {
      OFFSET = 0;
    }
    this.router.events.pipe(takeUntil(this.destroyed)).subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const rootUrl = this.locationStrategy.path(false);
        if (rootUrl !== this.rootUrl) {
          this.rootUrl = rootUrl;
        }
      }
    });
    this.route.fragment.pipe(takeUntil(this.destroyed)).subscribe((fragment) => {
      this.urlFragment = fragment;
      this.tocService.scrollToAnchor(this.urlFragment);
    });
    this.tocService.links$.pipe(takeUntil(this.destroyed)).subscribe((links) => {
      this.hideToc.set(!links || links.length === 0);
      if (!this.hideToc()) {
        this.tocService.scrollToAnchor(this.urlFragment);
      }
    });
    this.tocService.activeLink$.pipe(takeUntil(this.destroyed)).subscribe((activeLink) => {
      this.activeLink = activeLink;
    });
  }
  ngOnInit() {
  }
  ngOnDestroy() {
    this.destroyed.next();
  }
  onLinkClick($event, link) {
  }
  static {
    this.ɵfac = function TableOfContentsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TableOfContentsComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _TableOfContentsComponent,
      selectors: [["dg-toc"]],
      hostAttrs: [1, "dg-toc"],
      hostVars: 2,
      hostBindings: function TableOfContentsComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-d-none", ctx.hideToc());
        }
      },
      inputs: {
        container: [1, "container"]
      },
      decls: 5,
      vars: 3,
      consts: [[1, "dg-toc-container"], [3, "class"], [1, "dg-link", 3, "click", "href"]],
      template: function TableOfContentsComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵdomElementStart(0, "div", 0)(1, "ul");
          ɵɵrepeaterCreate(2, TableOfContentsComponent_For_3_Template, 3, 9, "li", 1, _forTrack0);
          ɵɵpipe(4, "async");
          ɵɵdomElementEnd()();
        }
        if (rf & 2) {
          ɵɵadvance();
          ɵɵattribute("aria-label", "Table of Contents");
          ɵɵadvance();
          ɵɵrepeater(ɵɵpipeBind1(4, 1, ctx.tocService.links$));
        }
      },
      dependencies: [AsyncPipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableOfContentsComponent, [{
    type: Component,
    args: [{
      selector: "dg-toc",
      imports: [AsyncPipe],
      host: {
        class: "dg-toc",
        "[class.dg-d-none]": "hideToc()"
      },
      template: `<div class="dg-toc-container">
  <ul [attr.aria-label]="'Table of Contents'">
    @for (link of tocService.links$ | async; track link.id; let i = $index) {
      <li class="dg-level-{{ link.type }}" [attr.data-level]="link.level - tocService.highestLevel + 1">
        <a
          class="dg-link"
          [class.active]="link === activeLink"
          (click)="onLinkClick($event, link)"
          [href]="rootUrl + '#' + link.id"
          [attr.data-level]="link.level - tocService.highestLevel + 1"
        >
          {{ link.name }}
        </a>
      </li>
    }
  </ul>
</div>
`
    }]
  }], () => [], {
    container: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "container",
        required: false
      }]
    }]
  });
})();
var github = `<svg focusable="false" viewBox="0 0 51.8 50.4" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em">
<path
  d="M25.9,0.2C11.8,0.2,0.3,11.7,0.3,25.8c0,11.3,7.3,20.9,17.5,24.3c1.3,0.2,1.7-0.6,1.7-1.2c0-0.6,0-2.6,0-4.8c-7.1,1.5-8.6-3-8.6-3c-1.2-3-2.8-3.7-2.8-3.7c-2.3-1.6,0.2-1.6,0.2-1.6c2.6,0.2,3.9,2.6,3.9,2.6c2.3,3.9,6,2.8,7.5,2.1c0.2-1.7,0.9-2.8,1.6-3.4c-5.7-0.6-11.7-2.8-11.7-12.7c0-2.8,1-5.1,2.6-6.9c-0.3-0.7-1.1-3.3,0.3-6.8c0,0,2.1-0.7,7,2.6c2-0.6,4.2-0.9,6.4-0.9c2.2,0,4.4,0.3,6.4,0.9c4.9-3.3,7-2.6,7-2.6c1.4,3.5,0.5,6.1,0.3,6.8c1.6,1.8,2.6,4.1,2.6,6.9c0,9.8-6,12-11.7,12.6c0.9,0.8,1.7,2.4,1.7,4.7c0,3.4,0,6.2,0,7c0,0.7,0.5,1.5,1.8,1.2c10.2-3.4,17.5-13,17.5-24.3C51.5,11.7,40.1,0.2,25.9,0.2z"
></path>
</svg>`;
var code = `<svg
viewBox="0 0 16 16"
xmlns="http://www.w3.org/2000/svg"
fit=""
height="1em"
width="1em"
preserveAspectRatio="xMidYMid meet"
focusable="false"
>
<g fill-rule="evenodd">
  <path d="M.003 8.306l4.302 4.304.849-.848L.852 7.458z"></path>
  <path d="M0 8.308l.847.85 4.31-4.296-.847-.85zM10.8 4.861l4.309 4.296.848-.85-4.309-4.296z"></path>
  <path d="M10.804 11.762l.849.848 4.302-4.304-.85-.848zM8.526 4L6.1 12.582l1.241.006 2.435-8.565z"></path>
</g>
</svg>`;
var external = `<svg
fit=""
focusable="false"
height="100%"
preserveAspectRatio="xMidYMid meet"
viewBox="0 0 24 24"
width="100%"
xmlns="http://www.w3.org/2000/svg"
>
<path d="M0 0h24v24H0z" fill="none"></path>
<path
  d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"
></path>
</svg>`;
var copy = `<svg
viewBox="0 0 16 16"
xmlns="http://www.w3.org/2000/svg"
fit=""
height="1em"
width="1em"
preserveAspectRatio="xMidYMid meet"
focusable="false"
>
<path
  d="M7.6 8.2V7h4.174v1.2H7.6zm0 3V10h4.174v1.2H7.6zm-4.4-10v10.074H2L2.003 2c0-1.088.895-2 1.997-2h7.585v1.2H3.2zM5 2h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm.2 1.2v11.6h8.6V3.2H5.2z"
></path>
</svg>`;
var check = `
<svg
  viewBox="0 0 16 16"
  xmlns="http://www.w3.org/2000/svg"
  fit=""
  height="1em"
  width="1em"
  preserveAspectRatio="xMidYMid meet"
  focusable="false"
>
  <path d="M6.012 11.201L1.313 6.832l-.817.879 5.54 5.15 9.304-9.163-.842-.855z"></path>
</svg>`;
var list = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="align-justify">
<g id="ageditor/align-justify" stroke-width="1" fill-rule="evenodd">
  <path d="M0 1h16v1.2H0V1zm0 6.4h16v1.2H0V7.4zm0 6.4h16V15H0v-1.2z" id="ag合并形状"></path>
</g>
</svg>`;
var arrowLeft = `<svg width="1em" height="1em" viewBox="0 0 16 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <!-- Generator: Sketch 55.2 (78181) - https://sketchapp.com -->
    <title>navigation/arrow-left</title>
    <desc>Created with Sketch.</desc>
    <g id="navigation/arrow-left" stroke="none" stroke-width="1"  fill-rule="evenodd">
        <path d="M7.4,4.14955232 L4.4383,7.3151 C4.2123,7.5571 3.8323,7.5691 3.5903,7.3431 C3.3483,7.1161 3.3353,6.7371 3.5623,6.4951 L7.53151194,2.2516372 C7.55538364,2.21814642 7.58305703,2.18659454 7.6145,2.1576 C7.8585,1.9336 8.2375,1.9496 8.4615,2.1946 L12.4315,6.5176 C12.6565,6.7616 12.6395,7.1416 12.3955,7.3656 C12.1515,7.5896 11.7725,7.5736 11.5475,7.3296 L8.6,4.11846621 L8.6,13.2666667 C8.6,13.6712222 8.331,14 8,14 C7.668,14 7.4,13.6712222 7.4,13.2666667 L7.4,4.14955232 Z" id="形状结合"  transform="translate(7.995013, 7.999832) rotate(-90.000000) translate(-7.995013, -7.999832) "></path>
    </g>
</svg>`;
var arrowRight = `<svg width="1em" height="1em" viewBox="0 0 16 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <!-- Generator: Sketch 55.2 (78181) - https://sketchapp.com -->
    <title>navigation/arrow-right</title>
    <desc>Created with Sketch.</desc>
    <g id="navigation/arrow-right" stroke="none" stroke-width="1"  fill-rule="evenodd">
        <path d="M7.4,4.14955232 L4.4383,7.3151 C4.2123,7.5571 3.8323,7.5691 3.5903,7.3431 C3.3483,7.1161 3.3353,6.7371 3.5623,6.4951 L7.53151194,2.2516372 C7.55538364,2.21814642 7.58305703,2.18659454 7.6145,2.1576 C7.8585,1.9336 8.2375,1.9496 8.4615,2.1946 L12.4315,6.5176 C12.6565,6.7616 12.6395,7.1416 12.3955,7.3656 C12.1515,7.5896 11.7725,7.5736 11.5475,7.3296 L8.6,4.11846621 L8.6,13.2666667 C8.6,13.6712222 8.331,14 8,14 C7.668,14 7.4,13.6712222 7.4,13.2666667 L7.4,4.14955232 Z" id="形状结合"  transform="translate(7.995013, 7.999832) rotate(90.000000) translate(-7.995013, -7.999832) "></path>
    </g>
</svg>`;
var angleRight = `<svg width="16px" height="16px" viewBox="0 0 16 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <!-- Generator: Sketch 55.2 (78181) - https://sketchapp.com -->
    <title>navigation/angle-right</title>
    <desc>Created with Sketch.</desc>
    <g id="navigation/angle-right" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <path d="M7.97815,11.49765 L7.9728,11.503 L2.2998,5.831 L3.1298,5 L7.97807731,9.84827731 L12.8255,5 L13.6565,5.831 L7.9835,11.503 L7.97815,11.49765 Z" id="形状结合" fill="#888888" transform="translate(7.978150, 8.251500) scale(-1, -1) rotate(-270.000000) translate(-7.978150, -8.251500) "></path>
    </g>
</svg>`;
var search = `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fit="" height="1em" width="1em" preserveAspectRatio="xMidYMid meet" focusable="false"><g id="oonormal/search" stroke-width="1" fill-rule="evenodd"><path d="M6.751 12.303A5.557 5.557 0 0 1 1.2 6.751C1.2 3.691 3.69 1.2 6.751 1.2a5.558 5.558 0 0 1 5.551 5.551 5.557 5.557 0 0 1-5.551 5.552M6.751 0a6.751 6.751 0 1 0 4.309 11.949l3.855 3.855a.6.6 0 1 0 .849-.849l-3.854-3.853A6.751 6.751 0 0 0 6.751 0" id="ooFill-1"></path></g></svg>`;
var empty = `<svg width="148px" height="134px" viewBox="0 0 148 134" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" class="ng-star-inserted"><defs><filter x="0.0%" y="0.0%" width="100.0%" height="100.0%" filterUnits="objectBoundingBox" id="filter-1"><feGaussianBlur stdDeviation="0" in="SourceGraphic"></feGaussianBlur></filter></defs><g id="148x134" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g id="编组-6" transform="translate(1.000000, 1.000000)"><ellipse id="椭圆形" fill="#EDEEF2" opacity="0.3" filter="url(#filter-1)" cx="73.0800017" cy="115.920003" rx="73.0800017" ry="16.8000004"></ellipse><g id="编组-5" transform="translate(15.120000, 0.000000)"><polygon id="矩形" fill="#E2E4E9" points="19.2789848 49.5600011 99.1200023 48.7200011 117.600003 75.9297673 117.600003 92.313049 0 92.313049 0 75.0356267"></polygon><path d="M23.5200005,0 L94.0800002,0 C97.7913538,2.06413823e-16 100.8,3.00864655 100.8,6.72000015 L100.8,99.1200023 L100.8,99.1200023 L16.8000004,99.1200023 L16.8000004,6.72000015 C16.8000004,3.00864655 19.8086469,1.56994302e-15 23.5200005,0 Z" id="矩形" fill="#F9FAFB"></path><path d="M30.9200007,12.4400003 L86.6800019,12.4400003 C88.5356787,12.4400003 90.040002,13.9443236 90.040002,15.8000004 L90.040002,42.000001 C90.040002,43.8556778 88.5356787,45.360001 86.6800019,45.360001 L30.9200007,45.360001 C29.0643239,45.360001 27.5600006,43.8556778 27.5600006,42.000001 L27.5600006,15.8000004 C27.5600006,13.9443236 29.0643239,12.4400003 30.9200007,12.4400003 Z" id="矩形" fill="#E8EAEE"></path><text id="</null>" font-family="PingFangSC-Medium, PingFang SC" font-size="15.1200003" font-weight="400" fill="#BCBECD"><tspan x="33.6000008" y="32.8000004">&lt;/null&gt;</tspan></text><rect id="矩形" fill="#E8EAEE" x="27.5600006" y="52.0800012" width="61.4800014" height="5.04000011" rx="2.52000006"></rect><rect id="矩形备份" fill="#E8EAEE" x="27.5600006" y="63.8400014" width="61.4800014" height="5.04000011" rx="2.52000006"></rect><path d="M0,75.6000017 L29.280235,75.6000017 C32.0637502,75.6000017 34.3202352,77.8564866 34.3202352,80.6400018 L34.3202352,86.2591426 C34.3202352,89.0426578 36.5767201,91.2991427 39.3602353,91.2991427 L78.4136737,91.2991427 C81.1971889,91.2991427 83.4536738,89.0426578 83.4536738,86.2591426 L83.4536738,80.6400018 C83.4536738,77.8564866 85.7101587,75.6000017 88.4936739,75.6000017 L117.600003,75.6000017 L117.600003,75.6000017 L117.600003,110.880003 C117.600003,115.519195 113.839194,119.280003 109.200002,119.280003 L8.40000019,119.280003 C3.76080819,119.280003 -6.53729019e-15,115.519195 0,110.880003 L0,75.6000017 L0,75.6000017 Z" id="矩形" fill="#EDEFF2"></path></g></g></g></svg>`;
var stackBlitz = `<svg viewBox="0 0 28 28" aria-hidden="true" class="StackBlitzLogo-module-boltIcon-3IWaX" width="28" height="28"><path d="M12.747 16.273h-7.46L18.925 1.5l-3.671 10.227h7.46L9.075 26.5l3.671-10.227z"></path></svg>`;
var lightTheme = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="4" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="9" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M21 5.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-5ZM21 37.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-5ZM42.5 21a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-5a.5.5 0 0 1 .5-.5h5ZM10.5 21a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-5a.5.5 0 0 1 .5-.5h5ZM39.203 34.96a.5.5 0 0 1 0 .707l-3.536 3.536a.5.5 0 0 1-.707 0l-3.535-3.536a.5.5 0 0 1 0-.707l3.535-3.535a.5.5 0 0 1 .707 0l3.536 3.535ZM16.575 12.333a.5.5 0 0 1 0 .707l-3.535 3.535a.5.5 0 0 1-.707 0L8.797 13.04a.5.5 0 0 1 0-.707l3.536-3.536a.5.5 0 0 1 .707 0l3.535 3.536ZM13.04 39.203a.5.5 0 0 1-.707 0l-3.536-3.536a.5.5 0 0 1 0-.707l3.536-3.535a.5.5 0 0 1 .707 0l3.536 3.535a.5.5 0 0 1 0 .707l-3.536 3.536ZM35.668 16.575a.5.5 0 0 1-.708 0l-3.535-3.535a.5.5 0 0 1 0-.707l3.535-3.536a.5.5 0 0 1 .708 0l3.535 3.536a.5.5 0 0 1 0 .707l-3.535 3.535Z"/></svg>`;
var darkTheme = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="4" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path fill="currentColor" stroke="none" d="M42.108 29.769c.124-.387-.258-.736-.645-.613A17.99 17.99 0 0 1 36 30c-9.941 0-18-8.059-18-18 0-1.904.296-3.74.844-5.463.123-.387-.226-.768-.613-.645C10.558 8.334 5 15.518 5 24c0 10.493 8.507 19 19 19 8.482 0 15.666-5.558 18.108-13.231Z"/></svg>`;
var systemTheme = `<svg fill="none" stroke="currentColor" stroke-width="4" viewBox="0 0 48 48" width="1em" height="1em"><path d="M24 32v8m0 0h-9m9 0h9M7 32h34a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v22a1 1 0 0 0 1 1Z"></path></svg>`;
var locale = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M2 5C2 3.34315 3.34315 2 5 2H7C8.65685 2 10 3.34315 10 5V11H8V8.5H4V11H2V5ZM4 6.5H8V5C8 4.44772 7.55228 4 7 4H5C4.44772 4 4 4.44772 4 5V6.5ZM12 3.5H18C19.6569 3.5 21 4.84315 21 6.5V9H19V6.5C19 5.94772 18.5523 5.5 18 5.5H12V3.5ZM18 11.5V13H22V15H20.9381C20.7182 16.7638 19.9241 18.3492 18.7488 19.5634C19.4441 19.845 20.2041 20 21 20H22V22H21C19.5425 22 18.1765 21.6102 17.0001 20.9297C15.8234 21.6104 14.4572 22 13 22H12V20H13C13.7962 20 14.5562 19.8449 15.2514 19.5633C14.6487 18.9407 14.1463 18.2205 13.7704 17.4291L13.3413 16.5258L15.1478 15.6676L15.5769 16.5709C15.9219 17.2971 16.4081 17.9427 16.9999 18.4723C17.9921 17.5843 18.687 16.371 18.917 15H12V13H16V11.5H18ZM6 13V19C6 19.5523 6.44772 20 7 20H9.5V22H7C5.34315 22 4 20.6569 4 19V13H6Z" fill="currentColor"/>
</svg>`;
var BUILTIN_SVGS = {
  github,
  code,
  external,
  copy,
  check,
  list,
  arrowLeft,
  arrowRight,
  angleRight,
  search,
  empty,
  stackBlitz,
  locale,
  lightTheme,
  darkTheme,
  systemTheme
};
var IconComponent = class _IconComponent {
  set iconName(name) {
    this.setSvg(name);
  }
  constructor(elementRef, domSanitizer) {
    this.elementRef = elementRef;
    this.domSanitizer = domSanitizer;
    this.isIcon = true;
  }
  ngOnInit() {
  }
  ngAfterViewInit() {
  }
  setSvg(name) {
    const svg = BUILTIN_SVGS[name];
    if (svg) {
      this.elementRef.nativeElement.innerHTML = svg;
    } else {
      this.elementRef.nativeElement.innerHTML = "";
    }
  }
  static {
    this.ɵfac = function IconComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IconComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(DomSanitizer));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _IconComponent,
      selectors: [["dg-icon"]],
      hostVars: 2,
      hostBindings: function IconComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-icon", ctx.isIcon);
        }
      },
      inputs: {
        iconName: "iconName"
      },
      standalone: false,
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IconComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵprojectionDef();
          ɵɵprojection(0);
        }
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IconComponent, [{
    type: Component,
    args: [{
      selector: "dg-icon",
      standalone: false,
      template: "<ng-content></ng-content>\n"
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: DomSanitizer
  }], {
    isIcon: [{
      type: HostBinding,
      args: ["class.dg-icon"]
    }],
    iconName: [{
      type: Input
    }]
  });
})();
function colorMetadata(color) {
  let obj;
  if (color.startsWith("#")) {
    obj = hexColorMetadata(color);
  } else if (color.startsWith("rgb")) {
    obj = rgbColorMetadata(color);
  } else {
    throw new Error("unsupported color format " + color);
  }
  return obj;
}
function hexColorMetadata(color) {
  const rgx = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const hex = color.replace(rgx, (m, r, g, b) => r + r + g + g + b + b);
  const rgb = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return rgb ? {
    r: parseInt(rgb[1], 16),
    g: parseInt(rgb[2], 16),
    b: parseInt(rgb[3], 16)
  } : {};
}
function rgbColorMetadata(color) {
  const result = /rgb\(([0-9]{1,3})\s*[,\s]\s*([0-9]{1,3})\s*[,\s]\s*([0-9]{1,3})\)/i.exec(color);
  return result ? {
    r: parseInt(result[1], 10),
    g: parseInt(result[2], 10),
    b: parseInt(result[3], 10)
  } : {};
}
var LABEL_LIST = ["primary", "danger", "warning", "info"];
var LabelComponent = class _LabelComponent {
  set labelType(value) {
    if (LABEL_LIST.includes(value)) {
      this.classList = ["dg-label", `dg-label-${value}`];
    } else {
      this.classList = ["dg-label"];
      this.renderer.setStyle(this.elementRef.nativeElement, "background-color", this.getBackgroundColor(value));
      this.renderer.setStyle(this.elementRef.nativeElement, "color", value);
    }
  }
  constructor(elementRef, renderer) {
    this.elementRef = elementRef;
    this.renderer = renderer;
  }
  ngOnInit() {
  }
  getBackgroundColor(color) {
    const {
      r,
      g,
      b
    } = colorMetadata(color);
    return `rgba(${r},${g},${b},0.20)`;
  }
  static {
    this.ɵfac = function LabelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LabelComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _LabelComponent,
      selectors: [["dg-label"]],
      hostVars: 2,
      hostBindings: function LabelComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassMap(ctx.classList);
        }
      },
      inputs: {
        labelType: "labelType"
      },
      standalone: false,
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function LabelComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵprojectionDef();
          ɵɵprojection(0);
        }
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LabelComponent, [{
    type: Component,
    args: [{
      selector: "dg-label",
      standalone: false,
      template: "<ng-content></ng-content>\n"
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }], {
    classList: [{
      type: HostBinding,
      args: [`class`]
    }],
    labelType: [{
      type: Input
    }]
  });
})();
var LocalesSelectorComponent = class _LocalesSelectorComponent {
  constructor(global, navigationService, location2) {
    this.global = global;
    this.navigationService = navigationService;
    this.location = location2;
    this.isDropdownOpen = false;
  }
  ngOnInit() {
    this.locale = this.global.locale;
  }
  openDropdown() {
    this.isDropdownOpen = true;
  }
  closeDropdown() {
    this.isDropdownOpen = false;
  }
  selectLocale(locale2) {
    this.locale = locale2;
    this.isDropdownOpen = false;
    this.localeModelChange();
  }
  localeModelChange() {
    const isDefaultLocale = this.locale === this.global.config.defaultLocale;
    const localKeyFromUrl = this.global.getLocalKeyFromUrl();
    if (isDefaultLocale) {
      this.global.setLocale(this.locale);
    }
    const currentPath = this.location.path();
    if (localKeyFromUrl) {
      this.location.go(currentPath.replace("/" + localKeyFromUrl, isDefaultLocale ? "" : `/${this.locale}`));
    } else {
      this.location.go(isDefaultLocale ? currentPath : `/${this.locale}${currentPath}`);
    }
    location.href = location.href;
  }
  static {
    this.ɵfac = function LocalesSelectorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LocalesSelectorComponent)(ɵɵdirectiveInject(GlobalContext), ɵɵdirectiveInject(NavigationService), ɵɵdirectiveInject(Location));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _LocalesSelectorComponent,
      selectors: [["dg-locales-selector"]],
      hostAttrs: [1, "dg-locales-selector"],
      hostBindings: function LocalesSelectorComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          ɵɵlistener("mouseenter", function LocalesSelectorComponent_mouseenter_HostBindingHandler() {
            return ctx.openDropdown();
          })("mouseleave", function LocalesSelectorComponent_mouseleave_HostBindingHandler() {
            return ctx.closeDropdown();
          });
        }
      },
      standalone: false,
      decls: 2,
      vars: 2,
      consts: [["type", "button", 1, "action-icon", 3, "ngClass"], [1, "locales-container"], ["iconName", "locale"], [1, "locales-menu"], [1, "locale", 3, "ngClass"], [1, "locale", 3, "click", "ngClass"]],
      template: function LocalesSelectorComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, LocalesSelectorComponent_Conditional_0_Template, 2, 3, "button", 0);
          ɵɵconditionalCreate(1, LocalesSelectorComponent_Conditional_1_Template, 4, 0, "div", 1);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.global.config.locales && ctx.global.config.locales.length > 1 ? 0 : -1);
          ɵɵadvance();
          ɵɵconditional(!!ctx.isDropdownOpen ? 1 : -1);
        }
      },
      dependencies: [NgClass, IconComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocalesSelectorComponent, [{
    type: Component,
    args: [{
      selector: "dg-locales-selector",
      standalone: false,
      host: {
        class: "dg-locales-selector"
      },
      template: '@if (global.config.locales && global.config.locales.length > 1) {\n  <button type="button" class="action-icon" [ngClass]="{ active: !!isDropdownOpen }">\n    <dg-icon iconName="locale"></dg-icon>\n  </button>\n}\n@if (!!isDropdownOpen) {\n  <div class="locales-container">\n    <div class="locales-menu">\n      @for (item of global.config.locales; track item) {\n        <div class="locale" [ngClass]="{ active: item.key === locale }" (click)="selectLocale(item.key)">\n          {{ item.name }}\n        </div>\n      }\n    </div>\n  </div>\n}\n'
    }]
  }], () => [{
    type: GlobalContext
  }, {
    type: NavigationService
  }, {
    type: Location
  }], {
    openDropdown: [{
      type: HostListener,
      args: ["mouseenter"]
    }],
    closeDropdown: [{
      type: HostListener,
      args: ["mouseleave"]
    }]
  });
})();
var LogoComponent = class _LogoComponent {
  constructor(global, elementRef, viewContainerRef) {
    this.global = global;
    this.elementRef = elementRef;
    this.viewContainerRef = viewContainerRef;
  }
  ngOnInit() {
    this.viewContainerRef.createEmbeddedView(this.logoTemplate);
    const hostElement = this.elementRef.nativeElement;
    hostElement.remove();
  }
  static {
    this.ɵfac = function LogoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LogoComponent)(ɵɵdirectiveInject(GlobalContext), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ViewContainerRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _LogoComponent,
      selectors: [["dg-logo"]],
      viewQuery: function LogoComponent_Query(rf, ctx) {
        if (rf & 1) {
          ɵɵviewQuery(_c2, 7);
        }
        if (rf & 2) {
          let _t;
          ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.logoTemplate = _t.first);
        }
      },
      standalone: false,
      decls: 4,
      vars: 0,
      consts: [["logo", ""], ["defaultLogo", ""], ["alt", "Logo", 1, "logo", 3, "src"], ["version", "1.1", "id", "docgeni-logo", "data-name", "docgeni-logo", "xmlns", "http://www.w3.org/2000/svg", 0, "xmlns", "xlink", "http://www.w3.org/1999/xlink", "x", "0px", "y", "0px", "viewBox", "0 0 30 30", 0, "xml", "space", "preserve", 1, "logo", 2, "enable-background", "new 0 0 30 30"], ["type", "text/css"], ["d", "M3.74,3.26h13.54c0,0,4.5,0,7.99,4.66c2.33,3.12,2.31,5.42,2.31,5.42s-0.88-2.44-7.04-2.41\n c-7.43,0.04-10.59,0.04-10.59,0.04S3.23,11.28,3.74,3.26z", 1, "st0"], ["d", "M6.37,3.26h10.92c0,0,4.5,0,7.99,4.66c2.33,3.12,2.31,5.42,2.31,5.42s-0.88-2.44-7.04-2.41\n c-7.43,0.04-7.97,0.04-7.97,0.04S5.87,11.28,6.37,3.26z", 1, "st1"], ["d", "M16.04,26.74H2.45L4.88,14.5h6.77l-1.02,5.15h5.4c2.52,0,4.58-2.06,4.58-4.58s-2.06-4.58-4.58-4.58h-1.98\n   v-7.1h1.98c6.44,0,11.68,5.24,11.68,11.68C27.72,21.5,22.48,26.74,16.04,26.74z", 1, "st2"], ["d", "M27.64,13.61c0,0-3.95-0.9-7.06,0.88c0,0-0.31-2.39-2.47-3.55C18.11,10.95,27.32,8.46,27.64,13.61z", 1, "st3"], ["d", "M8.99,3.26h8.68c0,0,3.92,0,7.6,4.66c2.24,2.84,2.38,5.92,2.38,5.92s0.06-2.89-4.48-2.9\n c-7.4-0.02-7.97,0.04-7.97,0.04S8.49,11.28,8.99,3.26z", 1, "st4"]],
      template: function LogoComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵtemplate(0, LogoComponent_ng_template_0_Template, 2, 1, "ng-template", null, 0, ɵɵtemplateRefExtractor)(2, LogoComponent_ng_template_2_Template, 10, 0, "ng-template", null, 1, ɵɵtemplateRefExtractor);
        }
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LogoComponent, [{
    type: Component,
    args: [{
      selector: "dg-logo",
      standalone: false,
      template: '<ng-template #logo>\n  @if (global.config.logoUrl) {\n    <img class="logo" alt="Logo" [src]="global.config.logoUrl" />\n  } @else {\n    <svg\n      version="1.1"\n      class="logo"\n      id="docgeni-logo"\n      data-name="docgeni-logo"\n      xmlns="http://www.w3.org/2000/svg"\n      xmlns:xlink="http://www.w3.org/1999/xlink"\n      x="0px"\n      y="0px"\n      viewBox="0 0 30 30"\n      style="enable-background: new 0 0 30 30"\n      xml:space="preserve"\n    >\n      <style type="text/css">\n        .st0 {\n          fill: #00cc05;\n        }\n        .st1 {\n          fill: #ffda00;\n        }\n        .st2 {\n          fill: #246eff;\n        }\n        .st3 {\n          fill: #004ab5;\n        }\n        .st4 {\n          fill: #ff5050;\n        }\n      </style>\n      <g>\n        <path\n          class="st0"\n          d="M3.74,3.26h13.54c0,0,4.5,0,7.99,4.66c2.33,3.12,2.31,5.42,2.31,5.42s-0.88-2.44-7.04-2.41\n c-7.43,0.04-10.59,0.04-10.59,0.04S3.23,11.28,3.74,3.26z"\n        />\n        <path\n          class="st1"\n          d="M6.37,3.26h10.92c0,0,4.5,0,7.99,4.66c2.33,3.12,2.31,5.42,2.31,5.42s-0.88-2.44-7.04-2.41\n c-7.43,0.04-7.97,0.04-7.97,0.04S5.87,11.28,6.37,3.26z"\n        />\n        <g>\n          <path\n            class="st2"\n            d="M16.04,26.74H2.45L4.88,14.5h6.77l-1.02,5.15h5.4c2.52,0,4.58-2.06,4.58-4.58s-2.06-4.58-4.58-4.58h-1.98\n   v-7.1h1.98c6.44,0,11.68,5.24,11.68,11.68C27.72,21.5,22.48,26.74,16.04,26.74z"\n          />\n        </g>\n        <path class="st3" d="M27.64,13.61c0,0-3.95-0.9-7.06,0.88c0,0-0.31-2.39-2.47-3.55C18.11,10.95,27.32,8.46,27.64,13.61z" />\n        <path\n          class="st4"\n          d="M8.99,3.26h8.68c0,0,3.92,0,7.6,4.66c2.24,2.84,2.38,5.92,2.38,5.92s0.06-2.89-4.48-2.9\n c-7.4-0.02-7.97,0.04-7.97,0.04S8.49,11.28,8.99,3.26z"\n        />\n      </g>\n    </svg>\n  }\n</ng-template>\n\n<ng-template #defaultLogo>\n  <svg\n    version="1.1"\n    class="logo"\n    id="docgeni-logo"\n    data-name="docgeni-logo"\n    xmlns="http://www.w3.org/2000/svg"\n    xmlns:xlink="http://www.w3.org/1999/xlink"\n    x="0px"\n    y="0px"\n    viewBox="0 0 30 30"\n    style="enable-background: new 0 0 30 30"\n    xml:space="preserve"\n  >\n    <style type="text/css">\n      .st0 {\n        fill: #00cc05;\n      }\n      .st1 {\n        fill: #ffda00;\n      }\n      .st2 {\n        fill: #246eff;\n      }\n      .st3 {\n        fill: #004ab5;\n      }\n      .st4 {\n        fill: #ff5050;\n      }\n    </style>\n    <g>\n      <path\n        class="st0"\n        d="M3.74,3.26h13.54c0,0,4.5,0,7.99,4.66c2.33,3.12,2.31,5.42,2.31,5.42s-0.88-2.44-7.04-2.41\n c-7.43,0.04-10.59,0.04-10.59,0.04S3.23,11.28,3.74,3.26z"\n      />\n      <path\n        class="st1"\n        d="M6.37,3.26h10.92c0,0,4.5,0,7.99,4.66c2.33,3.12,2.31,5.42,2.31,5.42s-0.88-2.44-7.04-2.41\n c-7.43,0.04-7.97,0.04-7.97,0.04S5.87,11.28,6.37,3.26z"\n      />\n      <g>\n        <path\n          class="st2"\n          d="M16.04,26.74H2.45L4.88,14.5h6.77l-1.02,5.15h5.4c2.52,0,4.58-2.06,4.58-4.58s-2.06-4.58-4.58-4.58h-1.98\n   v-7.1h1.98c6.44,0,11.68,5.24,11.68,11.68C27.72,21.5,22.48,26.74,16.04,26.74z"\n        />\n      </g>\n      <path class="st3" d="M27.64,13.61c0,0-3.95-0.9-7.06,0.88c0,0-0.31-2.39-2.47-3.55C18.11,10.95,27.32,8.46,27.64,13.61z" />\n      <path\n        class="st4"\n        d="M8.99,3.26h8.68c0,0,3.92,0,7.6,4.66c2.24,2.84,2.38,5.92,2.38,5.92s0.06-2.89-4.48-2.9\n c-7.4-0.02-7.97,0.04-7.97,0.04S8.49,11.28,8.99,3.26z"\n      />\n    </g>\n  </svg>\n</ng-template>\n'
    }]
  }], () => [{
    type: GlobalContext
  }, {
    type: ElementRef
  }, {
    type: ViewContainerRef
  }], {
    logoTemplate: [{
      type: ViewChild,
      args: ["logo", {
        static: true
      }]
    }]
  });
})();
var SearchService = class _SearchService {
  get hasAlgolia() {
    return !!(this.global.config.algolia && this.global.config.algolia.apiKey && this.global.config.algolia.indexName);
  }
  constructor(global, document2) {
    this.global = global;
    this.document = document2;
    this.allPages = [];
    this.destroyed$ = new Subject();
    this.result = [];
  }
  initSearch(searchSelector) {
    if (this.hasAlgolia) {
      this.initAlgolia(searchSelector);
    } else {
      this.initInnerSearch(searchSelector);
    }
  }
  initAlgolia(searchSelector) {
    return __async(this, null, function* () {
      const algoliaConfig = this.global.config.algolia;
      const algolia = algoliaConfig?.appId ? {
        appId: algoliaConfig.appId,
        apiKey: algoliaConfig.apiKey,
        indexName: algoliaConfig.indexName
      } : {
        apiKey: algoliaConfig?.apiKey,
        indexName: algoliaConfig?.indexName
      };
      window.global = window;
      window.process = {
        env: {
          DEBUG: void 0
        }
      };
      const {
        default: docsearch
      } = yield import("./npm-KY6GV3FK.js");
      docsearch(__spreadProps(__spreadValues({}, algolia), {
        inputSelector: searchSelector,
        algoliaOptions: {
          hitsPerPage: 5,
          facetFilters: [`lang: ${this.global.locale}`]
        },
        transformData: (hits) => {
          if (location.href.indexOf(this.global.locale) < 0) {
            hits.forEach((hit) => {
              hit.url = hit.url.replace(`${this.global.locale}/`, "");
            });
          }
          return hits;
        }
        // debug: true
      }));
    });
  }
  initInnerSearch(searchSelector) {
    this.generatePages();
    const searchContainer = this.document.querySelector(searchSelector);
    if (searchContainer) {
      fromEvent(searchContainer, "input").pipe(debounceTime(100), map(() => {
        return searchContainer.value;
      }), distinctUntilChanged(), takeUntil(this.destroyed$)).subscribe((value) => {
        this.result = this.searchPages(value);
      });
    } else {
      throw new Error("not find search container");
    }
  }
  generatePages() {
    this.allPages = [];
    this.global.docItems.forEach((docItem) => {
      const path = this.global.config.mode === "full" && docItem.channelPath ? `${docItem.channelPath}/${docItem.path}` : docItem.path;
      const parentPage = {
        title: `${docItem.title} ${docItem.subtitle ? docItem.subtitle : ""}`,
        id: docItem.id,
        path
      };
      this.allPages.push(parentPage);
      (docItem.headings || []).forEach((heading) => {
        this.allPages.push({
          title: heading.name,
          id: heading.id,
          path: `${path}#${heading.id}`,
          parent: parentPage
        });
      });
    });
  }
  searchPages(keywords) {
    const searchText = keywords?.trim().toLowerCase();
    if (searchText) {
      return this.allPages.filter((item) => {
        return item.title.toLowerCase().indexOf(searchText) > -1;
      });
    } else {
      return [];
    }
  }
  trackByFn(index, item) {
    return item.id || index;
  }
  static {
    this.ɵfac = function SearchService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchService)(ɵɵinject(GlobalContext), ɵɵinject(DOCUMENT));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _SearchService,
      factory: _SearchService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: GlobalContext
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], null);
})();
var TRANSLATES = {
  "zh-cn": {
    OVERVIEW: "概览",
    EXAMPLES: "示例",
    HOME: "首页",
    LAST_UPDATED_TIME: "最后更新",
    PRE_PAGE: "上一篇",
    NEXT_PAGE: "下一篇",
    SEARCH: "搜索"
  },
  "en-us": {
    OVERVIEW: "Overview",
    EXAMPLES: "Examples",
    HOME: "Home",
    LAST_UPDATED_TIME: "Last updated",
    PRE_PAGE: "Previous",
    NEXT_PAGE: "Next",
    SEARCH: "Search"
  }
};
var TranslatePipe = class _TranslatePipe {
  constructor(global) {
    this.global = global;
  }
  transform(key) {
    const langTranslates = TRANSLATES[this.global.locale.toLowerCase()] || TRANSLATES["en-us"];
    return langTranslates[key] ? langTranslates[key] : key;
  }
  static {
    this.ɵfac = function TranslatePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TranslatePipe)(ɵɵdirectiveInject(GlobalContext, 16));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgTranslate",
      type: _TranslatePipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TranslatePipe, [{
    type: Pipe,
    args: [{
      name: "dgTranslate",
      standalone: false
    }]
  }], () => [{
    type: GlobalContext
  }], null);
})();
var HighlightPipe = class _HighlightPipe {
  constructor(domSanitizer) {
    this.domSanitizer = domSanitizer;
  }
  highlightTitle(keywords, title) {
    const reg = new RegExp(`(${keywords})`, "gi");
    const chunks = title.split(reg);
    let formatTitle = "";
    chunks.forEach((chunk) => {
      if (chunk) {
        formatTitle = formatTitle + (chunk.toLocaleLowerCase() === keywords ? `<span class="dg-word-highlight">${chunk}</span>` : chunk);
      }
    });
    return formatTitle;
  }
  transform(keywords, title) {
    keywords = (keywords || "").trim().toLocaleLowerCase();
    if (keywords && title) {
      const template = this.highlightTitle(keywords, title);
      return this.domSanitizer.bypassSecurityTrustHtml(template);
    } else {
      return title;
    }
  }
  static {
    this.ɵfac = function HighlightPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HighlightPipe)(ɵɵdirectiveInject(DomSanitizer, 16));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "highlight",
      type: _HighlightPipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HighlightPipe, [{
    type: Pipe,
    args: [{
      name: "highlight",
      standalone: false
    }]
  }], () => [{
    type: DomSanitizer
  }], null);
})();
var SearchComponent = class _SearchComponent {
  constructor(searchService, router) {
    this.searchService = searchService;
    this.router = router;
  }
  ngOnInit() {
  }
  ngAfterViewInit() {
    this.searchService.initSearch("#inputSearch");
  }
  focus() {
    this.isFocus = true;
  }
  blur() {
    setTimeout(() => {
      this.isFocus = false;
      this.searchText = "";
      this.hasSearchText = false;
    }, 200);
  }
  change() {
    setTimeout(() => {
      this.hasSearchText = !!this.searchText?.trim();
    }, 200);
  }
  toRoute($event, item) {
    if (!item.path.startsWith("http")) {
      $event.preventDefault();
      this.router.navigateByUrl(item.path);
    }
  }
  static {
    this.ɵfac = function SearchComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SearchComponent)(ɵɵdirectiveInject(SearchService), ɵɵdirectiveInject(Router));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _SearchComponent,
      selectors: [["dg-search"]],
      standalone: false,
      decls: 5,
      vars: 5,
      consts: [[1, "dg-search-container"], ["iconName", "search", 1, "search-icon"], ["id", "inputSearch", 1, "search", 3, "ngModelChange", "blur", "focus", "ngModel", "placeholder"], [1, "search-results-container", 3, "is-searching", "result-empty"], [1, "search-results-container"], [1, "search-result", 3, "href"], ["iconName", "empty", 1, "empty-icon"], [1, "search-result", 3, "click", "href"], [3, "innerHtml"]],
      template: function SearchComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelementStart(0, "div", 0);
          ɵɵelement(1, "dg-icon", 1);
          ɵɵelementStart(2, "input", 2);
          ɵɵpipe(3, "dgTranslate");
          ɵɵtwoWayListener("ngModelChange", function SearchComponent_Template_input_ngModelChange_2_listener($event) {
            ɵɵtwoWayBindingSet(ctx.searchText, $event) || (ctx.searchText = $event);
            return $event;
          });
          ɵɵlistener("ngModelChange", function SearchComponent_Template_input_ngModelChange_2_listener() {
            return ctx.change();
          })("blur", function SearchComponent_Template_input_blur_2_listener() {
            return ctx.blur();
          })("focus", function SearchComponent_Template_input_focus_2_listener() {
            return ctx.focus();
          });
          ɵɵelementEnd();
          ɵɵconditionalCreate(4, SearchComponent_Conditional_4_Template, 4, 5, "div", 3);
          ɵɵelementEnd();
        }
        if (rf & 2) {
          ɵɵadvance(2);
          ɵɵtwoWayProperty("ngModel", ctx.searchText);
          ɵɵproperty("placeholder", ɵɵpipeBind1(3, 3, "SEARCH"));
          ɵɵadvance(2);
          ɵɵconditional(!ctx.searchService.hasAlgolia ? 4 : -1);
        }
      },
      dependencies: [DefaultValueAccessor, NgControlStatus, NgModel, IconComponent, TranslatePipe, HighlightPipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchComponent, [{
    type: Component,
    args: [{
      selector: "dg-search",
      standalone: false,
      template: `<div class="dg-search-container">
  <dg-icon iconName="search" class="search-icon"></dg-icon>
  <input
    class="search"
    id="inputSearch"
    [(ngModel)]="searchText"
    (ngModelChange)="change()"
    [placeholder]="'SEARCH' | dgTranslate"
    (blur)="blur()"
    (focus)="focus()"
  />
  @if (!searchService.hasAlgolia) {
    <div
      class="search-results-container"
      [class.is-searching]="hasSearchText && isFocus"
      [class.result-empty]="searchService.result.length === 0"
    >
      @for (item of searchService.result; track searchService.trackByFn($index, item)) {
        <a class="search-result" [href]="item.path" (click)="toRoute($event, item)">
          @if (item.parent) {
            {{ item.parent.title }} &gt;
          }
          <span [innerHtml]="searchText | highlight: item.title"></span>
        </a>
      }
      @if (hasSearchText && searchService.result.length === 0) {
        <dg-icon class="empty-icon" iconName="empty"></dg-icon>
      }
    </div>
  }
</div>
`
    }]
  }], () => [{
    type: SearchService
  }, {
    type: Router
  }], null);
})();
var IsModeLitePipe = class _IsModeLitePipe {
  constructor() {
  }
  transform(mode) {
    return mode === "lite";
  }
  static {
    this.ɵfac = function IsModeLitePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IsModeLitePipe)();
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgIsLite",
      type: _IsModeLitePipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsModeLitePipe, [{
    type: Pipe,
    args: [{
      name: "dgIsLite",
      standalone: false
    }]
  }], () => [], null);
})();
var IsModeFullPipe = class _IsModeFullPipe {
  constructor() {
  }
  transform(mode) {
    return mode === "full";
  }
  static {
    this.ɵfac = function IsModeFullPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IsModeFullPipe)();
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgIsFull",
      type: _IsModeFullPipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsModeFullPipe, [{
    type: Pipe,
    args: [{
      name: "dgIsFull",
      standalone: false
    }]
  }], () => [], null);
})();
var SidebarComponent = class _SidebarComponent {
  constructor(global, router, activatedRoute) {
    this.global = global;
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.isSidebar = true;
    this.menuDisplayMap = /* @__PURE__ */ new Map();
    this.initDisplay = true;
  }
  ngOnInit() {
    this.router.events.pipe(filter((item) => item instanceof NavigationEnd)).subscribe(() => {
      this.updateGroupsCollapseStates();
    });
  }
  toggle(menu) {
    if (!menu.items || !menu.items.length) {
      return;
    }
    const status = this.menuDisplayMap.get(menu);
    this.setMenuOpen(menu, !status);
  }
  setMenuOpen(menu, open) {
    this.menuDisplayMap.set(menu, open);
  }
  ngOnChanges() {
    if (this.initDisplay) {
      this.setMenuDisplay(this.menus);
    }
    this.updateGroupsCollapseStates();
  }
  updateGroupsCollapseStates() {
    let ancestors = [];
    for (const menu of this.global.docItems) {
      const urlTree = this.router.createUrlTree(["./" + menu.path], {
        relativeTo: this.activatedRoute
      });
      const result = this.router.isActive(urlTree, !menu.examples);
      if (result) {
        ancestors = menu.ancestors || [];
        break;
      }
    }
    ancestors.forEach((menu) => {
      this.setMenuOpen(menu, true);
    });
  }
  setMenuDisplay(menus) {
    for (const menu of menus) {
      this.menuDisplayMap.set(menu, true);
      if (menu.items && menu.items.length) {
        this.setMenuDisplay(menu.items);
      }
    }
  }
  static {
    this.ɵfac = function SidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SidebarComponent)(ɵɵdirectiveInject(GlobalContext), ɵɵdirectiveInject(Router), ɵɵdirectiveInject(ActivatedRoute));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _SidebarComponent,
      selectors: [["dg-sidebar"]],
      hostVars: 2,
      hostBindings: function SidebarComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-sidebar", ctx.isSidebar);
        }
      },
      inputs: {
        menus: "menus"
      },
      standalone: false,
      features: [ɵɵNgOnChangesFeature],
      decls: 13,
      vars: 9,
      consts: [["navTemplate", ""], ["changeLanguageTemplate", ""], ["routerLinkActive", "routerLinkActive"], [1, "dg-sidebar-header"], [1, "dg-menu"], [1, "menu-item"], [1, "title", 3, "routerLink"], [1, "description"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [4, "ngTemplateOutlet"], [1, "menu-group", 3, "menu-group--open"], [1, "menu-group"], [1, "group-header", 3, "click"], [1, "group-title"], [1, "group-arrow"], [1, "group-body"], [3, "iconName"], ["target", "_blank", 1, "item-content", 3, "href"], ["iconName", "external", 1, "external-icon"], ["routerLinkActive", "active", 1, "menu-item", 3, "routerLinkActiveOptions"], [1, "item-content", 3, "routerLink"], [1, "item-content-title"], [1, "subtitle"], [1, "item-content-label"], [3, "labelType"], [1, "dg-toc-menu"], [1, "action-items"], [1, "action-item"]],
      template: function SidebarComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, SidebarComponent_Conditional_0_Template, 5, 4, "div", 3);
          ɵɵpipe(1, "dgIsLite");
          ɵɵconditionalCreate(2, SidebarComponent_Conditional_2_Template, 1, 0, "dg-search");
          ɵɵpipe(3, "dgIsLite");
          ɵɵelementStart(4, "div", 4);
          ɵɵrepeaterCreate(5, SidebarComponent_For_6_Template, 2, 4, "ng-container", 5, ɵɵrepeaterTrackByIdentity);
          ɵɵconditionalCreate(7, SidebarComponent_Conditional_7_Template, 1, 1, "ng-container");
          ɵɵpipe(8, "dgIsLite");
          ɵɵtemplate(9, SidebarComponent_ng_template_9_Template, 2, 1, "ng-template", null, 0, ɵɵtemplateRefExtractor);
          ɵɵelementEnd();
          ɵɵtemplate(11, SidebarComponent_ng_template_11_Template, 1, 1, "ng-template", null, 1, ɵɵtemplateRefExtractor);
        }
        if (rf & 2) {
          ɵɵconditional(ɵɵpipeBind1(1, 3, ctx.global.config.mode) ? 0 : -1);
          ɵɵadvance(2);
          ɵɵconditional(ɵɵpipeBind1(3, 5, ctx.global.config.mode) ? 2 : -1);
          ɵɵadvance(3);
          ɵɵrepeater(ctx.menus);
          ɵɵadvance(2);
          ɵɵconditional(ɵɵpipeBind1(8, 7, ctx.global.config.mode) ? 7 : -1);
        }
      },
      dependencies: [NgTemplateOutlet, RouterLink, RouterLinkActive, TableOfContentsComponent, IconComponent, LabelComponent, LocalesSelectorComponent, LogoComponent, SearchComponent, IsModeLitePipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarComponent, [{
    type: Component,
    args: [{
      selector: "dg-sidebar",
      standalone: false,
      template: `@if (global.config.mode | dgIsLite) {
  <div class="dg-sidebar-header">
    <dg-logo></dg-logo>
    <a [routerLink]="['/']" class="title">{{ global.config.title }}</a>
    @if (global.config.description) {
      <span class="description">{{ global.config.description }}</span>
    }
  </div>
}
@if (global.config.mode | dgIsLite) {
  <dg-search></dg-search>
}
<div class="dg-menu">
  @for (menu of menus; track menu) {
    <ng-container class="menu-item">
      <ng-container *ngTemplateOutlet="navTemplate; context: { $implicit: menu }"></ng-container>
    </ng-container>
  }
  @if (global.config.mode | dgIsLite) {
    <ng-container *ngTemplateOutlet="changeLanguageTemplate"></ng-container>
  }

  <ng-template let-menu #navTemplate>
    @if (menu.items) {
      @if (menu.items.length > 0) {
        <div class="menu-group" [class.menu-group--open]="menuDisplayMap.get(menu)">
          <div class="group-header" (click)="toggle(menu)">
            @if (menu.title) {
              <div class="group-title">
                {{ menu.title }}
              </div>
            }
            @if (menu.items && menu.items.length) {
              <div class="group-arrow"><dg-icon [iconName]="'angleRight'"></dg-icon></div>
            }
          </div>
          <div class="group-body">
            @for (menu of menu.items; track menu) {
              <ng-container *ngTemplateOutlet="navTemplate; context: { $implicit: menu }"></ng-container>
            }
          </div>
        </div>
      }
    } @else {
      @if (menu.isExternal) {
        <div class="menu-item">
          <a class="item-content" href="{{ menu.path }}" target="_blank">
            <dg-icon class="external-icon" iconName="external"></dg-icon> {{ menu.title }}
          </a>
        </div>
      } @else {
        <div
          class="menu-item"
          #routerLinkActive="routerLinkActive"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: !menu.examples }"
        >
          <a class="item-content" [routerLink]="['./' + menu.path]">
            <div class="item-content-title">
              {{ menu.title }}
              @if (menu.subtitle) {
                <span class="subtitle">{{ menu.subtitle }}</span>
              }
            </div>
            <div class="item-content-label">
              @if (menu.label) {
                <dg-label [labelType]="menu.label.color">{{ menu.label.text }}</dg-label>
              }
            </div>
          </a>
        </div>
        @if (menu.toc === 'menu' && routerLinkActive.isActive) {
          <dg-toc class="dg-toc-menu"></dg-toc>
        }
      }
    }
  </ng-template>
</div>

<ng-template #changeLanguageTemplate>
  @if (global.config.locales && global.config.locales.length > 1) {
    <div class="action-items">
      <div class="action-item">
        <dg-locales-selector></dg-locales-selector>
      </div>
    </div>
  }
</ng-template>
`
    }]
  }], () => [{
    type: GlobalContext
  }, {
    type: Router
  }, {
    type: ActivatedRoute
  }], {
    isSidebar: [{
      type: HostBinding,
      args: [`class.dg-sidebar`]
    }],
    menus: [{
      type: Input
    }]
  });
})();
var ChannelComponent = class _ChannelComponent {
  constructor() {
    this.isLayout = true;
    this.isScrollContainer = true;
    this.exampleComponentType = null;
    this.exampleModuleFactory = null;
    this.route = inject(ActivatedRoute);
    this.navigationService = inject(NavigationService);
    this.global = inject(GlobalContext);
    this.menus = computed(() => {
      return this.navigationService.channel?.items;
    }, ...ngDevMode ? [{
      debugName: "menus"
    }] : []);
  }
  ngOnInit() {
    const path = this.route.snapshot.routeConfig?.path;
    this.navigationService.selectChannelByPath(path);
  }
  ngOnDestroy() {
    this.navigationService.clearChannel();
  }
  static {
    this.ɵfac = function ChannelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChannelComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ChannelComponent,
      selectors: [["dg-channel"]],
      hostVars: 4,
      hostBindings: function ChannelComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-layout", ctx.isLayout)("dg-scroll-container", ctx.isScrollContainer);
        }
      },
      standalone: false,
      decls: 1,
      vars: 1,
      consts: [[3, "menus"]],
      template: function ChannelComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, ChannelComponent_Conditional_0_Template, 2, 1);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.navigationService.channel ? 0 : -1);
        }
      },
      dependencies: [RouterOutlet, SidebarComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChannelComponent, [{
    type: Component,
    args: [{
      selector: "dg-channel",
      standalone: false,
      template: '@if (navigationService.channel) {\n  <dg-sidebar [menus]="menus()"></dg-sidebar>\n  <router-outlet></router-outlet>\n}\n'
    }]
  }], () => [], {
    isLayout: [{
      type: HostBinding,
      args: [`class.dg-layout`]
    }],
    isScrollContainer: [{
      type: HostBinding,
      args: [`class.dg-scroll-container`]
    }]
  });
})();
var ChannelHomeComponent = class _ChannelHomeComponent {
  constructor(router, navigationService, global, route) {
    this.router = router;
    this.navigationService = navigationService;
    this.global = global;
    this.route = route;
  }
  ngOnInit() {
    const firstDocItem = this.navigationService.getChannelFirstDocItem();
    if (firstDocItem) {
      this.router.navigate(["./" + firstDocItem.path], {
        replaceUrl: true,
        relativeTo: this.route
      });
    }
  }
  static {
    this.ɵfac = function ChannelHomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChannelHomeComponent)(ɵɵdirectiveInject(Router), ɵɵdirectiveInject(NavigationService), ɵɵdirectiveInject(GlobalContext), ɵɵdirectiveInject(ActivatedRoute));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ChannelHomeComponent,
      selectors: [["dg-channel-home"]],
      standalone: false,
      decls: 0,
      vars: 0,
      template: function ChannelHomeComponent_Template(rf, ctx) {
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChannelHomeComponent, [{
    type: Component,
    args: [{
      selector: "dg-channel-home",
      template: ``,
      standalone: false
    }]
  }], () => [{
    type: Router
  }, {
    type: NavigationService
  }, {
    type: GlobalContext
  }, {
    type: ActivatedRoute
  }], null);
})();
var FooterComponent = class _FooterComponent {
  constructor(global, elementRef) {
    this.global = global;
    this.elementRef = elementRef;
    this.isHide = true;
  }
  ngOnInit() {
    if (this.global.config.footer) {
      this.elementRef.nativeElement.innerHTML = this.global.config.footer;
      this.isHide = false;
    } else {
      this.isHide = true;
    }
  }
  static {
    this.ɵfac = function FooterComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FooterComponent)(ɵɵdirectiveInject(GlobalContext), ɵɵdirectiveInject(ElementRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _FooterComponent,
      selectors: [["dg-footer"]],
      hostAttrs: [1, "dg-footer"],
      hostVars: 2,
      hostBindings: function FooterComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-hidden", ctx.isHide);
        }
      },
      standalone: false,
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function FooterComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵprojectionDef();
          ɵɵprojection(0);
        }
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FooterComponent, [{
    type: Component,
    args: [{
      selector: "dg-footer",
      host: {
        class: "dg-footer"
      },
      standalone: false,
      template: "<ng-content></ng-content>\n"
    }]
  }], () => [{
    type: GlobalContext
  }, {
    type: ElementRef
  }], {
    isHide: [{
      type: HostBinding,
      args: [`class.dg-hidden`]
    }]
  });
})();
var DocHeaderComponent = class _DocHeaderComponent {
  constructor(navigationService, global) {
    this.navigationService = navigationService;
    this.global = global;
  }
  ngOnInit() {
  }
  toggleSidebar(event) {
    this.navigationService.toggleSidebar();
    event.stopPropagation();
  }
  ngOnDestroy() {
    this.navigationService.resetShowSidebar();
  }
  static {
    this.ɵfac = function DocHeaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocHeaderComponent)(ɵɵdirectiveInject(NavigationService), ɵɵdirectiveInject(GlobalContext));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _DocHeaderComponent,
      selectors: [["dg-doc-header"]],
      inputs: {
        title: "title",
        subtitle: "subtitle"
      },
      standalone: false,
      decls: 7,
      vars: 7,
      consts: [[1, "dg-doc-header"], ["href", "javascript:;", 1, "sidebar-toggler"], [1, "title"], [1, "subtitle"], ["href", "javascript:;", 1, "sidebar-toggler", 3, "click"], ["iconName", "list"]],
      template: function DocHeaderComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelementStart(0, "header", 0);
          ɵɵconditionalCreate(1, DocHeaderComponent_Conditional_1_Template, 2, 0, "a", 1);
          ɵɵpipe(2, "dgIsFull");
          ɵɵpipe(3, "dgIsLite");
          ɵɵelementStart(4, "span", 2);
          ɵɵtext(5);
          ɵɵelementEnd();
          ɵɵconditionalCreate(6, DocHeaderComponent_Conditional_6_Template, 2, 1, "span", 3);
          ɵɵelementEnd();
        }
        if (rf & 2) {
          ɵɵadvance();
          ɵɵconditional(ɵɵpipeBind1(2, 3, ctx.global.config.mode) && ctx.navigationService.channel || ɵɵpipeBind1(3, 5, ctx.global.config.mode) ? 1 : -1);
          ɵɵadvance(4);
          ɵɵtextInterpolate(ctx.title);
          ɵɵadvance();
          ɵɵconditional(ctx.subtitle ? 6 : -1);
        }
      },
      dependencies: [IconComponent, IsModeLitePipe, IsModeFullPipe],
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocHeaderComponent, [{
    type: Component,
    args: [{
      selector: "dg-doc-header",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: '<header class="dg-doc-header">\n  @if (((global.config.mode | dgIsFull) && navigationService.channel) || (global.config.mode | dgIsLite)) {\n    <a class="sidebar-toggler" href="javascript:;" (click)="toggleSidebar($event)"><dg-icon iconName="list"></dg-icon></a>\n  }\n\n  <span class="title">{{ title }}</span>\n  @if (subtitle) {\n    <span class="subtitle">{{ subtitle }}</span>\n  }\n</header>\n'
    }]
  }], () => [{
    type: NavigationService
  }, {
    type: GlobalContext
  }], {
    title: [{
      type: Input
    }],
    subtitle: [{
      type: Input
    }]
  });
})();
var ExampleService = class _ExampleService {
  generateEntryFile(module, component) {
    return [this.generateAppModuleTs(module, component), this.generateIndexHtml(), this.generateMainTs(), this.generateAppComponentTs(component.selector)];
  }
  generateAppModuleTs(module, component) {
    return {
      path: `src/app.module.ts`,
      content: `import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ${module.name} } from './examples.module';
import { AppComponent } from './app.component'
@NgModule({
    declarations: [AppComponent],
    imports: [BrowserModule,${module.name}],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule {
    constructor() {}
}
`
    };
  }
  generateMainTs() {
    return {
      path: `src/main.ts`,
      content: `import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app.module';
import 'zone.js';
platformBrowserDynamic().bootstrapModule(AppModule);
            `
    };
  }
  generateIndexHtml() {
    return {
      path: `src/index.html`,
      content: `<!DOCTYPE html>
<html lang="zh-cn">
  <head>
    <meta charset="utf-8" />
    <title>Docgeni</title>
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="assets/favicon.ico" />
  </head>
  <body>
    <app-root></app-root>
  </body>
</html>
`
    };
  }
  generateAppComponentTs(selector) {
    return {
      path: `src/app.component.ts`,
      content: `import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  template: '<${selector}></${selector}>',
})
export class AppComponent {}`
    };
  }
  static {
    this.ɵfac = function ExampleService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExampleService)();
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _ExampleService,
      factory: _ExampleService.ɵfac
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExampleService, [{
    type: Injectable
  }], null, null);
})();
var StackblitzExampleService = class _StackblitzExampleService extends ExampleService {
  createFormInput(key, value) {
    const input2 = document.createElement("textarea");
    input2.name = key;
    input2.value = value;
    input2.hidden = true;
    return input2;
  }
  open(files, module, component) {
    const form = document.createElement("form");
    form.hidden = true;
    form.target = "_blank";
    form.method = "post";
    form.action = `https://run.stackblitz.com/api/angular/v1`;
    const entryFiles = this.generateEntryFile(module, component);
    const allFiles = [...entryFiles, ...files];
    const filesMap = {};
    allFiles.forEach((item) => {
      filesMap[`files[${item.path}]`] = item.content;
    });
    for (const path in filesMap) {
      if (Object.prototype.hasOwnProperty.call(filesMap, path)) {
        const content = filesMap[path];
        form.appendChild(this.createFormInput(path, content));
      }
    }
    const packageJsonFile = allFiles.find((item) => item.path === "package.json");
    form.appendChild(this.createFormInput(`dependencies`, JSON.stringify(JSON.parse(packageJsonFile.content).dependencies)));
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
  }
  static {
    this.ɵfac = /* @__PURE__ */ (() => {
      let ɵStackblitzExampleService_BaseFactory;
      return function StackblitzExampleService_Factory(__ngFactoryType__) {
        return (ɵStackblitzExampleService_BaseFactory || (ɵStackblitzExampleService_BaseFactory = ɵɵgetInheritedFactory(_StackblitzExampleService)))(__ngFactoryType__ || _StackblitzExampleService);
      };
    })();
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _StackblitzExampleService,
      factory: _StackblitzExampleService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StackblitzExampleService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function coerceBooleanProperty(value) {
  return value !== null && value !== void 0 && `${value}` !== "false";
}
var ExampleRendererComponent = class _ExampleRendererComponent {
  get enableIvy() {
    return this.exampleLoader.enableIvy;
  }
  constructor(exampleLoader) {
    this.exampleLoader = exampleLoader;
    this.componentType = linkedSignal(() => {
      return this.exampleComponentType();
    }, ...ngDevMode ? [{
      debugName: "componentType"
    }] : []);
    this.exampleModuleFactory = null;
    this.name = input(...ngDevMode ? [void 0, {
      debugName: "name"
    }] : []);
    this.exampleModuleType = input(null, ...ngDevMode ? [{
      debugName: "exampleModuleType"
    }] : []);
    this.exampleComponentType = input(...ngDevMode ? [void 0, {
      debugName: "exampleComponentType"
    }] : []);
    this.exampleLoadSuccess = new EventEmitter();
    effect(() => {
      const name = this.name();
      if (name) {
        this.load(name);
      }
    });
  }
  ngOnInit() {
  }
  load(name) {
    this.exampleLoader.load(name).then((result) => {
      this.exampleModuleFactory = new NgModuleFactory(result.moduleType);
      this.componentType.set(result.componentType);
      this.exampleLoadSuccess.emit(result.example);
    });
  }
  static {
    this.ɵfac = function ExampleRendererComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExampleRendererComponent)(ɵɵdirectiveInject(ExampleLoader));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ExampleRendererComponent,
      selectors: [["dg-example-renderer"], ["", "dgExampleRenderer", ""]],
      inputs: {
        name: [1, "name"],
        exampleModuleType: [1, "exampleModuleType"],
        exampleComponentType: [1, "exampleComponentType"]
      },
      outputs: {
        exampleLoadSuccess: "exampleLoadSuccess"
      },
      standalone: false,
      decls: 1,
      vars: 1,
      consts: [[3, "ngComponentOutlet"]],
      template: function ExampleRendererComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, ExampleRendererComponent_Conditional_0_Template, 1, 1, null, 0);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.componentType() ? 0 : -1);
        }
      },
      dependencies: [NgComponentOutlet],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExampleRendererComponent, [{
    type: Component,
    args: [{
      selector: "dg-example-renderer, [dgExampleRenderer]",
      standalone: false,
      template: '@if (componentType()) {\n  <ng-template [ngComponentOutlet]="componentType()!"></ng-template>\n}\n'
    }]
  }], () => [{
    type: ExampleLoader
  }], {
    name: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "name",
        required: false
      }]
    }],
    exampleModuleType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "exampleModuleType",
        required: false
      }]
    }],
    exampleComponentType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "exampleComponentType",
        required: false
      }]
    }],
    exampleLoadSuccess: [{
      type: Output
    }]
  });
})();
var ContentRenderer = class _ContentRenderer {
  constructor() {
    this.url = input(...ngDevMode ? [void 0, {
      debugName: "url"
    }] : []);
    this.content = input(...ngDevMode ? [void 0, {
      debugName: "content"
    }] : []);
    this.contentRendered = new EventEmitter();
    this.http = inject(HttpClient);
    effect(() => {
      if (this.url()) {
        this.fetchDocument(this.url());
      }
    });
    effect(() => {
      if (this.content()) {
        this.updateDocument(this.content());
      }
    });
  }
  fetchDocument(url) {
    if (this.documentFetchSubscription) {
      this.documentFetchSubscription.unsubscribe();
    }
    this.documentFetchSubscription = this.http.get(url, {
      responseType: "text"
    }).subscribe((response) => {
      this.updateDocument(response);
    }, (error) => {
      this.showError(url, error);
    });
  }
  destroy() {
    this.documentFetchSubscription.unsubscribe();
  }
  static {
    this.ɵfac = function ContentRenderer_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ContentRenderer)();
    };
  }
  static {
    this.ɵdir = ɵɵdefineDirective({
      type: _ContentRenderer,
      inputs: {
        url: [1, "url"],
        content: [1, "content"]
      },
      outputs: {
        contentRendered: "contentRendered"
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContentRenderer, [{
    type: Directive
  }], () => [], {
    url: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "url",
        required: false
      }]
    }],
    content: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "content",
        required: false
      }]
    }],
    contentRendered: [{
      type: Output
    }]
  });
})();
var CopierService = class _CopierService {
  /** Copy the text value to the clipboard. */
  copyText(text) {
    this.createTextareaAndSelect(text);
    const copySuccessful = document.execCommand("copy");
    this.removeFake();
    return copySuccessful;
  }
  /**
   * Creates a hidden textarea element, sets its value from `text` property,
   * and makes a selection on it.
   */
  createTextareaAndSelect(text) {
    this.textarea = document.createElement("textarea");
    this.textarea.style.fontSize = "12pt";
    this.textarea.classList.add("dg-visually-hidden");
    const yPosition = window.pageYOffset || document.documentElement.scrollTop;
    this.textarea.style.top = yPosition + "px";
    this.textarea.setAttribute("readonly", "");
    this.textarea.value = text;
    document.body.appendChild(this.textarea);
    this.textarea.select();
    this.textarea.setSelectionRange(0, this.textarea.value.length);
  }
  /** Remove the text area from the DOM. */
  removeFake() {
    if (this.textarea) {
      document.body.removeChild(this.textarea);
      delete this.textarea;
    }
  }
  static {
    this.ɵfac = function CopierService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CopierService)();
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _CopierService,
      factory: _CopierService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CopierService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var CopyComponent = class _CopyComponent {
  constructor(copier) {
    this.copier = copier;
    this.icon = "copy";
    this.dgCopy = input("", ...ngDevMode ? [{
      debugName: "dgCopy"
    }] : []);
  }
  ngOnInit() {
  }
  copy($event) {
    this.copier.copyText(this.dgCopy());
    this.icon = "check";
    setTimeout(() => {
      this.icon = "copy";
    }, 2e3);
  }
  static {
    this.ɵfac = function CopyComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CopyComponent)(ɵɵdirectiveInject(CopierService));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _CopyComponent,
      selectors: [["dg-copy"], ["", "dgCopy", ""]],
      hostAttrs: [1, "dg-copy"],
      hostBindings: function CopyComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          ɵɵlistener("click", function CopyComponent_click_HostBindingHandler($event) {
            return ctx.copy($event);
          });
        }
      },
      inputs: {
        dgCopy: [1, "dgCopy"]
      },
      standalone: false,
      ngContentSelectors: _c0,
      decls: 2,
      vars: 1,
      consts: [[1, "color-primary", 3, "iconName"]],
      template: function CopyComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵprojectionDef();
          ɵɵprojection(0);
          ɵɵelement(1, "dg-icon", 0);
        }
        if (rf & 2) {
          ɵɵadvance();
          ɵɵproperty("iconName", ctx.icon);
        }
      },
      dependencies: [IconComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CopyComponent, [{
    type: Component,
    args: [{
      selector: "dg-copy,[dgCopy]",
      host: {
        class: "dg-copy"
      },
      standalone: false,
      template: '<ng-content></ng-content>\n<dg-icon class="color-primary" [iconName]="icon"></dg-icon>\n'
    }]
  }], () => [{
    type: CopierService
  }], {
    dgCopy: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dgCopy",
        required: false
      }]
    }],
    copy: [{
      type: HostListener,
      args: ["click", ["$event"]]
    }]
  });
})();
var SourceCodeComponent = class _SourceCodeComponent extends ContentRenderer {
  constructor() {
    super(...arguments);
    this.codeContent = viewChild("codeContent", __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "codeContent"
    } : {}), {
      read: ElementRef
    }));
    this.textContent = computed(() => {
      return this.codeContent()?.nativeElement?.textContent;
    }, ...ngDevMode ? [{
      debugName: "textContent"
    }] : []);
  }
  ngOnInit() {
  }
  updateDocument(content) {
    if (this.codeContent() && this.codeContent()?.nativeElement) {
      this.codeContent().nativeElement.innerHTML = content;
    }
  }
  showError(url, error) {
    console.log(error);
    if (this.textContent() && this.textContent().nativeElement) {
      this.codeContent().nativeElement.innerText = `Failed to load document: ${url}. Error: ${error.statusText}`;
    }
  }
  static {
    this.ɵfac = /* @__PURE__ */ (() => {
      let ɵSourceCodeComponent_BaseFactory;
      return function SourceCodeComponent_Factory(__ngFactoryType__) {
        return (ɵSourceCodeComponent_BaseFactory || (ɵSourceCodeComponent_BaseFactory = ɵɵgetInheritedFactory(_SourceCodeComponent)))(__ngFactoryType__ || _SourceCodeComponent);
      };
    })();
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _SourceCodeComponent,
      selectors: [["dg-source-code"], ["", "dgSourceCode", ""]],
      viewQuery: function SourceCodeComponent_Query(rf, ctx) {
        if (rf & 1) {
          ɵɵviewQuerySignal(ctx.codeContent, _c7, 5, ElementRef);
        }
        if (rf & 2) {
          ɵɵqueryAdvance();
        }
      },
      hostAttrs: [1, "dg-source-code"],
      standalone: false,
      features: [ɵɵInheritDefinitionFeature],
      decls: 3,
      vars: 1,
      consts: [["codeContent", ""], [1, "dg-source-code-content"], ["href", "javascript:;", "title", "Copy", 3, "dgCopy"]],
      template: function SourceCodeComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelement(0, "div", 1, 0)(2, "a", 2);
        }
        if (rf & 2) {
          ɵɵadvance(2);
          ɵɵproperty("dgCopy", ctx.textContent());
        }
      },
      dependencies: [CopyComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SourceCodeComponent, [{
    type: Component,
    args: [{
      selector: "dg-source-code, [dgSourceCode]",
      host: {
        class: "dg-source-code"
      },
      standalone: false,
      template: '<div class="dg-source-code-content" #codeContent></div>\n<a href="javascript:;" title="Copy" [dgCopy]="textContent()"></a>\n'
    }]
  }], null, {
    codeContent: [{
      type: ViewChild,
      args: ["codeContent", __spreadProps(__spreadValues({}, {
        read: ElementRef
      }), {
        isSignal: true
      })]
    }]
  });
})();
var EXAMPLES_HIGHLIGHTED_PATH = `examples-highlighted`;
var nameOrdersMap = {
  HTML: 1,
  TS: 2,
  SCSS: 3,
  CSS: 4
};
var ExampleViewerComponent = class _ExampleViewerComponent {
  get enableIvy() {
    return this.exampleLoader.enableIvy;
  }
  constructor() {
    this._inline = false;
    this.exampleLoader = inject(ExampleLoader);
    this.globalContext = inject(GlobalContext);
    this.http = inject(HttpClient);
    this.stackblitzExampleService = inject(StackblitzExampleService);
    this.name = input.required(...ngDevMode ? [{
      debugName: "name"
    }] : []);
    this.inline = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "inline"
    } : {}), {
      transform: coerceBooleanProperty
    }));
    this.example = signal(void 0, ...ngDevMode ? [{
      debugName: "example"
    }] : []);
    this.showSource = false;
    this.exampleTabs = [];
  }
  // Use short name such as TS, HTML, CSS replace exampleName.component.*, we need to transform
  // the file name to match the exampleName.component.* that displays main source files.
  transformFileName(fileName, exampleName) {
    return fileName.startsWith(`${exampleName}.component.`) ? fileName.replace(`${exampleName}.component.`, "").toUpperCase() : fileName;
  }
  ngOnInit() {
    this.exampleLoader.load(this.name()).then((result) => {
      this.exampleModuleType = result.moduleType;
      this.exampleComponentType = result.componentType;
      const example = result.example;
      this.example.set(example);
      const rootDir = this.globalContext.getAssetsContentPath(`${EXAMPLES_HIGHLIGHTED_PATH}/${example.module.importSpecifier}/${example.name}`);
      this.exampleTabs = example.sourceFiles.map((file) => {
        return {
          name: this.transformFileName(file.name, example.name),
          path: `${rootDir}/${file.highlightedPath}`
        };
      }).sort((a, b) => {
        const aOrder = nameOrdersMap[a.name] || Number.MAX_SAFE_INTEGER;
        const bOrder = nameOrdersMap[b.name] || Number.MAX_SAFE_INTEGER;
        return aOrder > bOrder ? 1 : aOrder === bOrder ? 0 : -1;
      });
      this.selectedTab = this.exampleTabs[0];
    });
  }
  selectExampleTab(tab) {
    this.selectedTab = tab;
  }
  toggleSource() {
    this.showSource = !this.showSource;
  }
  openStackBlitz() {
    forkJoin({
      examplesSources: this.http.get(`assets/content/examples-source-bundle/${this.example().module.importSpecifier}/bundle.json`),
      sharedFiles: this.http.get(`assets/stack-blitz/bundle.json`)
    }).subscribe((result) => {
      const {
        examplesSources,
        sharedFiles
      } = result;
      this.stackblitzExampleService.open([...examplesSources.map((item) => {
        return __spreadProps(__spreadValues({}, item), {
          path: `src/${item.path}`
        });
      }), ...sharedFiles], this.example().module, {
        name: this.example().componentName,
        selector: this.example().key
      });
    });
  }
  static {
    this.ɵfac = function ExampleViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExampleViewerComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ExampleViewerComponent,
      selectors: [["dg-example-viewer"]],
      hostAttrs: ["class.dg-example-viewer-inline", "inline()", 1, "dg-example-viewer"],
      hostVars: 1,
      hostBindings: function ExampleViewerComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          let tmp_0_0;
          ɵɵattribute("id", (tmp_0_0 = ctx.example()) == null ? null : tmp_0_0.key);
        }
      },
      inputs: {
        name: [1, "name"],
        inline: [1, "inline"]
      },
      standalone: false,
      decls: 1,
      vars: 1,
      consts: [["sourceCode", ""], [1, "dg-example-viewer-wrapper"], [1, "dg-example-viewer-header"], [1, "title"], ["dgExampleRenderer", "", 1, "dg-example-viewer-body", 3, "exampleModuleType", "exampleComponentType"], [1, "dg-example-viewer-actions", 3, "title"], ["title", "Copy source code", "href", "javascript:;", 1, "action-item", 3, "dgCopy"], ["title", "Toggle source code", "href", "javascript:;", 1, "action-item", 3, "click"], ["iconName", "code"], ["title", "Open example in new tab", "target", "_blank", 1, "action-item", 3, "href"], ["iconName", "external"], ["title", "Open example in StackBlitz", "target", "_blank", 1, "action-item", 3, "click"], ["iconName", "stackBlitz"], [1, "dg-example-viewer-sources", 3, "ngClass"], [1, "dg-tab-links"], ["href", "javascript:;", 1, "dg-tab-link", 3, "ngClass"], ["dgSourceCode", "", 3, "url"], ["href", "javascript:;", 1, "dg-tab-link", 3, "click", "ngClass"]],
      template: function ExampleViewerComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, ExampleViewerComponent_Conditional_0_Template, 19, 17, "div", 1);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.example() ? 0 : -1);
        }
      },
      dependencies: [NgClass, ExampleRendererComponent, IconComponent, SourceCodeComponent, CopyComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExampleViewerComponent, [{
    type: Component,
    args: [{
      selector: "dg-example-viewer",
      host: {
        "[attr.id]": "example()?.key",
        class: "dg-example-viewer",
        "class.dg-example-viewer-inline": "inline()"
      },
      standalone: false,
      template: `@if (example()) {
  <div class="dg-example-viewer-wrapper">
    <div class="dg-example-viewer-header">
      <span class="title">{{ example()!.title }}</span>
    </div>
    <div
      class="dg-example-viewer-body"
      [style.background]="example()!.background"
      [class.dg-example-viewer-compact]="example()!.compact"
      [class]="example()!.className"
      dgExampleRenderer
      [exampleModuleType]="exampleModuleType"
      [exampleComponentType]="exampleComponentType"
    ></div>
    <div class="dg-example-viewer-actions" title="{{ example()!.title }}">
      <a class="action-item" title="Copy source code" href="javascript:;" [dgCopy]="sourceCode?.textContent()"></a>
      <a class="action-item" title="Toggle source code" href="javascript:;" (click)="toggleSource()"><dg-icon iconName="code"></dg-icon></a>
      <a class="action-item" title="Open example in new tab" target="_blank" [href]="'~examples/' + name()"
        ><dg-icon iconName="external"></dg-icon
      ></a>
      <a class="action-item" title="Open example in StackBlitz" target="_blank" (click)="openStackBlitz()"
        ><dg-icon iconName="stackBlitz"></dg-icon
      ></a>
    </div>
    <div class="dg-example-viewer-sources" [ngClass]="{ 'dg-sources-show': showSource }">
      <div class="dg-tab-links">
        @for (tab of exampleTabs; track tab.name) {
          <a [ngClass]="{ active: tab === selectedTab }" class="dg-tab-link" href="javascript:;" (click)="selectExampleTab(tab)">{{
            tab.name
          }}</a>
        }
      </div>
      <pre #sourceCode dgSourceCode [url]="selectedTab.path"></pre>
    </div>
  </div>
}
`
    }]
  }], () => [], {
    name: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "name",
        required: true
      }]
    }],
    inline: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "inline",
        required: false
      }]
    }]
  });
})();
var Portal = class {
  /** Attach this portal to a host. */
  attach(host) {
    this._attachedHost = host;
    return host.attach(this);
  }
  /** Detach this portal from its host */
  detach() {
    const host = this._attachedHost;
    if (host !== null) {
      this._attachedHost = null;
      host.detach();
    }
  }
  /** Whether this portal is attached to a host. */
  get isAttached() {
    return this._attachedHost !== null;
  }
  /**
   * Sets the PortalOutlet reference without performing `attach()`. This is used directly by
   * the PortalOutlet when it is performing an `attach()` or `detach()`.
   */
  setAttachedHost(host) {
    this._attachedHost = host;
  }
};
var ComponentPortal = class extends Portal {
  constructor(component, viewContainerRef, injector, componentFactoryResolver) {
    super();
    this.component = component;
    this.viewContainerRef = viewContainerRef;
    this.injector = injector;
    this.componentFactoryResolver = componentFactoryResolver;
  }
};
var DomPortalOutlet = class {
  constructor(outletElement, componentFactoryResolver, appRef, defaultInjector, projectableNodes) {
    this.outletElement = outletElement;
    this.componentFactoryResolver = componentFactoryResolver;
    this.appRef = appRef;
    this.defaultInjector = defaultInjector;
    this.projectableNodes = projectableNodes;
  }
  attach(portal, replace = false) {
    const resolver = portal.componentFactoryResolver || this.componentFactoryResolver;
    const componentFactory = resolver.resolveComponentFactory(portal.component);
    let componentRef;
    if (portal.viewContainerRef) {
      componentRef = portal.viewContainerRef.createComponent(componentFactory, portal.viewContainerRef.length, portal.injector || portal.viewContainerRef.injector, this.projectableNodes);
      this.setDisposeFn(() => {
        componentRef.destroy();
      });
    } else {
      componentRef = componentFactory.create(portal.injector || this.defaultInjector);
      this.appRef.attachView(componentRef.hostView);
      this.setDisposeFn(() => {
        this.appRef.detachView(componentRef.hostView);
        componentRef.destroy();
      });
    }
    if (replace) {
      this.outletElement.replaceWith(this.getComponentRootNode(componentRef));
    } else {
      this.outletElement.appendChild(this.getComponentRootNode(componentRef));
    }
    this.attachedPortal = portal;
    return componentRef;
  }
  hasAttached() {
    return !!this.attachedPortal;
  }
  /** Detaches a previously attached portal. */
  detach() {
    if (this.attachedPortal) {
      this.attachedPortal.setAttachedHost(null);
      this.attachedPortal = null;
    }
    this.invokeDisposeFn();
  }
  /** Permanently dispose of this portal host. */
  dispose() {
    if (this.hasAttached()) {
      this.detach();
    }
    this.invokeDisposeFn();
    this.isDisposed = true;
  }
  /** @docs-private */
  setDisposeFn(fn) {
    this.disposeFn = fn;
  }
  invokeDisposeFn() {
    if (this.disposeFn) {
      this.disposeFn();
      this.disposeFn = null;
    }
  }
  /** Gets the root HTMLElement for an instantiated component. */
  getComponentRootNode(componentRef) {
    return componentRef.hostView.rootNodes[0];
  }
};
var ContentViewerComponent = class _ContentViewerComponent extends ContentRenderer {
  constructor(elementRef, appRef, componentFactoryResolver, injector, viewContainerRef, ngZone, tocService, cdr) {
    super();
    this.elementRef = elementRef;
    this.appRef = appRef;
    this.componentFactoryResolver = componentFactoryResolver;
    this.injector = injector;
    this.viewContainerRef = viewContainerRef;
    this.ngZone = ngZone;
    this.tocService = tocService;
    this.cdr = cdr;
    this.portalHosts = [];
  }
  ngOnInit() {
  }
  updateDocument(content) {
    this.elementRef.nativeElement.innerHTML = content;
    this.loadComponents("example", ExampleViewerComponent);
    getBuiltInComponents().forEach((item) => {
      this.loadComponents(item.selector, item.component, true);
    });
    this.cdr.markForCheck();
    this.ngZone.run(() => {
      setTimeout(() => {
        this.contentRendered.emit(this.elementRef.nativeElement);
        this.updateTableOfContents(this.elementRef.nativeElement);
      });
    });
  }
  updateTableOfContents(docViewerContent) {
    if (docViewerContent) {
      this.tocService.generateToc(docViewerContent);
    }
  }
  loadComponents(selector, componentClass, replace = false) {
    const exampleElements = this.elementRef.nativeElement.querySelectorAll(selector);
    Array.prototype.slice.call(exampleElements).forEach((element) => {
      const portalHost = new DomPortalOutlet(element, this.componentFactoryResolver, this.appRef, this.injector, [element.childNodes]);
      const examplePortal = new ComponentPortal(componentClass, this.viewContainerRef);
      const exampleViewerRef = portalHost.attach(examplePortal, replace);
      const compMetadata = reflectComponentType(componentClass);
      const inputsOfKey = compMetadata?.inputs.reduce((result, item) => {
        result[item.templateName] = item;
        return result;
      }, {}) || {};
      for (const attributeKey in element.attributes) {
        if (Object.prototype.hasOwnProperty.call(element.attributes, attributeKey)) {
          const attribute = element.attributes[attributeKey];
          const qualifiedName = attribute.nodeName;
          const setAttributeFn = exampleViewerRef.instance["setAttribute"];
          if (inputsOfKey[attribute.nodeName]) {
            exampleViewerRef.setInput(qualifiedName, element.getAttribute(qualifiedName));
          } else {
            exampleViewerRef.instance[qualifiedName] = element.getAttribute(qualifiedName);
          }
          if (setAttributeFn) {
            setAttributeFn.call(exampleViewerRef.instance, qualifiedName, element.getAttribute(qualifiedName) || "");
          }
        }
      }
      this.portalHosts.push(portalHost);
    });
  }
  /** Show an error that occurred when fetching a document. */
  showError(url, error) {
    console.log(error);
    this.elementRef.nativeElement.innerText = `Failed to load document: ${url}. Error: ${error.statusText}`;
  }
  clearLiveExamples() {
    this.portalHosts.forEach((h) => h.dispose());
    this.portalHosts = [];
  }
  ngOnDestroy() {
    this.clearLiveExamples();
    this.tocService.reset();
    super.destroy();
  }
  static {
    this.ɵfac = function ContentViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ContentViewerComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ApplicationRef), ɵɵdirectiveInject(ComponentFactoryResolver$1), ɵɵdirectiveInject(Injector), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(TocService), ɵɵdirectiveInject(ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ContentViewerComponent,
      selectors: [["dg-content-viewer"]],
      hostAttrs: [1, "dg-doc-content"],
      standalone: false,
      features: [ɵɵInheritDefinitionFeature],
      decls: 1,
      vars: 0,
      template: function ContentViewerComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵtext(0, "Loading...");
        }
      },
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContentViewerComponent, [{
    type: Component,
    args: [{
      selector: "dg-content-viewer",
      template: "Loading...",
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "dg-doc-content"
      },
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: ApplicationRef
  }, {
    type: ComponentFactoryResolver$1
  }, {
    type: Injector
  }, {
    type: ViewContainerRef
  }, {
    type: NgZone
  }, {
    type: TocService
  }, {
    type: ChangeDetectorRef
  }], null);
})();
var DocMetaComponent = class _DocMetaComponent {
  constructor() {
    this.hideDocMeta = signal(false, ...ngDevMode ? [{
      debugName: "hideDocMeta"
    }] : []);
    this.lastUpdatedTime = signal(void 0, ...ngDevMode ? [{
      debugName: "lastUpdatedTime"
    }] : []);
    this.contributors = signal(void 0, ...ngDevMode ? [{
      debugName: "contributors"
    }] : []);
    this.http = inject(HttpClient);
    this.globalContext = inject(GlobalContext);
    this.docItem = input.required(...ngDevMode ? [{
      debugName: "docItem"
    }] : []);
    effect(() => {
      const docItem = this.docItem();
      untracked(() => {
        if (docItem.originPath && this.globalContext.owner && this.globalContext.repo) {
          this.http.get(`https://api.github.com/repos/${this.globalContext.owner}/${this.globalContext.repo}/commits`, {
            params: {
              path: docItem.originPath
            }
          }).pipe(filter((result) => !!result.length)).subscribe((result) => {
            this.contributors.set(Array.from(new Set(result.map((item) => item.author.login))));
            this.lastUpdatedTime.set(new Date(result[0].commit.author.date));
            this.hideDocMeta.set(false);
          });
        } else {
          this.contributors.set(void 0);
          this.lastUpdatedTime.set(void 0);
          this.hideDocMeta.set(true);
        }
      });
    });
  }
  ngOnChanges() {
  }
  static {
    this.ɵfac = function DocMetaComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocMetaComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _DocMetaComponent,
      selectors: [["dg-doc-meta"]],
      hostAttrs: [1, "dg-doc-meta"],
      hostVars: 2,
      hostBindings: function DocMetaComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-d-none", ctx.hideDocMeta());
        }
      },
      inputs: {
        docItem: [1, "docItem"]
      },
      standalone: false,
      features: [ɵɵNgOnChangesFeature],
      decls: 2,
      vars: 2,
      consts: [[1, "dg-contributor-avatar-list"], [1, "dg-contribution-last-time"], [1, "dg-contributor-avatar", 3, "title"], [1, "dg-contributor-avatar", "dg-contributor-other"], [3, "src"]],
      template: function DocMetaComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, DocMetaComponent_Conditional_0_Template, 6, 8, "div", 0);
          ɵɵconditionalCreate(1, DocMetaComponent_Conditional_1_Template, 4, 7, "div", 1);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.contributors() ? 0 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.lastUpdatedTime() ? 1 : -1);
        }
      },
      dependencies: [SlicePipe, DatePipe, TranslatePipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocMetaComponent, [{
    type: Component,
    args: [{
      selector: "dg-doc-meta",
      host: {
        class: "dg-doc-meta",
        "[class.dg-d-none]": "hideDocMeta()"
      },
      standalone: false,
      template: `@if (contributors()) {
  <div class="dg-contributor-avatar-list">
    @for (item of contributors() | slice: 0 : 3; track item; let i = $index) {
      <div class="dg-contributor-avatar" [title]="item">
        <img src="https://avatars.githubusercontent.com/{{ item }}" />
      </div>
    }
    @if ((contributors()! | slice: 3).length) {
      <div class="dg-contributor-avatar dg-contributor-other">
        {{ (contributors()! | slice: 3).length }}
      </div>
    }
  </div>
}
@if (lastUpdatedTime()) {
  <div class="dg-contribution-last-time">
    {{ 'LAST_UPDATED_TIME' | dgTranslate }}
    {{ lastUpdatedTime() | date: 'yyyy/MM/dd' }}
  </div>
}
`
    }]
  }], () => [], {
    docItem: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "docItem",
        required: true
      }]
    }]
  });
})();
var DocPagesLinksComponent = class _DocPagesLinksComponent {
  constructor(globalContext) {
    this.globalContext = globalContext;
  }
  ngOnInit() {
    if (this.docPages.pre) {
      this.preRouterLink = this.globalContext.config.mode === "lite" ? `/${this.docPages.pre.path}` : `/${this.docPages.pre.channelPath}/${this.docPages.pre.path}`;
    }
    if (this.docPages.next) {
      this.nextRouterLink = this.globalContext.config.mode === "lite" ? `/${this.docPages.next.path}` : `/${this.docPages.next.channelPath}/${this.docPages.next.path}`;
    }
  }
  static {
    this.ɵfac = function DocPagesLinksComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocPagesLinksComponent)(ɵɵdirectiveInject(GlobalContext));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _DocPagesLinksComponent,
      selectors: [["dg-doc-pages-links"]],
      hostAttrs: [1, "dg-pages-link"],
      inputs: {
        docPages: "docPages"
      },
      standalone: false,
      decls: 2,
      vars: 2,
      consts: [[1, "dg-page-link"], [3, "routerLink"], [1, "dg-page-link-icon"], ["iconName", "arrowLeft"], [1, "dg-page-link-label"], [1, "dg-page-link-title"], ["iconName", "arrowRight"]],
      template: function DocPagesLinksComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, DocPagesLinksComponent_Conditional_0_Template, 10, 7, "div", 0);
          ɵɵconditionalCreate(1, DocPagesLinksComponent_Conditional_1_Template, 10, 7, "div", 0);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.docPages.pre && ctx.preRouterLink ? 0 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.docPages.next && ctx.nextRouterLink ? 1 : -1);
        }
      },
      dependencies: [RouterLink, IconComponent, TranslatePipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocPagesLinksComponent, [{
    type: Component,
    args: [{
      selector: "dg-doc-pages-links",
      host: {
        class: "dg-pages-link"
      },
      standalone: false,
      template: `@if (docPages.pre && preRouterLink) {
  <div class="dg-page-link">
    <a [routerLink]="[preRouterLink]">
      <div class="dg-page-link-icon">
        <dg-icon iconName="arrowLeft"></dg-icon>
      </div>
      <div>
        <div class="dg-page-link-label">
          {{ 'PRE_PAGE' | dgTranslate }}
        </div>
        <div class="dg-page-link-title">
          {{ docPages.pre.title }}
        </div>
      </div>
    </a>
  </div>
}
@if (docPages.next && nextRouterLink) {
  <div class="dg-page-link">
    <a [routerLink]="[nextRouterLink]">
      <div class="dg-page-link-icon">
        <dg-icon iconName="arrowRight"></dg-icon>
      </div>
      <div>
        <div class="dg-page-link-label">
          {{ 'NEXT_PAGE' | dgTranslate }}
        </div>
        <div class="dg-page-link-title">
          {{ docPages.next.title }}
        </div>
      </div>
    </a>
  </div>
}
`
    }]
  }], () => [{
    type: GlobalContext
  }], {
    docPages: [{
      type: Input
    }]
  });
})();
var ComponentViewerComponent = class _ComponentViewerComponent {
  constructor() {
    this.docItem = input.required(...ngDevMode ? [{
      debugName: "docItem"
    }] : []);
  }
  ngOnInit() {
  }
  static {
    this.ɵfac = function ComponentViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ComponentViewerComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ComponentViewerComponent,
      selectors: [["dg-component-viewer"]],
      hostAttrs: [1, "dg-component-viewer"],
      inputs: {
        docItem: [1, "docItem"]
      },
      standalone: false,
      decls: 3,
      vars: 2,
      consts: [[3, "docItem"], [3, "title", "subtitle"], [1, "dg-tab-links"], ["routerLinkActive", "active", 1, "dg-tab-link", 3, "routerLink"]],
      template: function ComponentViewerComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, ComponentViewerComponent_Conditional_0_Template, 5, 5);
          ɵɵelement(1, "router-outlet")(2, "dg-doc-meta", 0);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.docItem() ? 0 : -1);
          ɵɵadvance(2);
          ɵɵproperty("docItem", ctx.docItem());
        }
      },
      dependencies: [RouterOutlet, RouterLink, RouterLinkActive, DocHeaderComponent, DocMetaComponent, TranslatePipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComponentViewerComponent, [{
    type: Component,
    args: [{
      selector: "dg-component-viewer",
      host: {
        class: "dg-component-viewer"
      },
      standalone: false,
      template: `@if (docItem()) {
  <dg-doc-header [title]="docItem().title!" [subtitle]="docItem().subtitle!"></dg-doc-header>
  <div class="dg-tab-links">
    @if (docItem().overview) {
      <a class="dg-tab-link" [routerLink]="['./overview']" routerLinkActive="active">{{ 'OVERVIEW' | dgTranslate }}</a>
    }
    @if (docItem().examples!.length > 0) {
      <a class="dg-tab-link" [routerLink]="['./examples']" routerLinkActive="active">{{ 'EXAMPLES' | dgTranslate }}</a>
    }
    @if (docItem().api) {
      <a class="dg-tab-link" [routerLink]="['./api']" routerLinkActive="active">API</a>
    }
  </div>
}
<router-outlet></router-outlet>
<dg-doc-meta [docItem]="docItem()"></dg-doc-meta>
`
    }]
  }], () => [], {
    docItem: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "docItem",
        required: true
      }]
    }]
  });
})();
var ComponentEmptyComponent = class _ComponentEmptyComponent {
  constructor() {
  }
  ngOnInit() {
  }
  static {
    this.ɵfac = function ComponentEmptyComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ComponentEmptyComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ComponentEmptyComponent,
      selectors: [["dg-component-empty"]],
      hostAttrs: [1, "dg-component-empty"],
      standalone: false,
      decls: 2,
      vars: 0,
      template: function ComponentEmptyComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelementStart(0, "p");
          ɵɵtext(1, "Current component has not been documented.");
          ɵɵelementEnd();
        }
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComponentEmptyComponent, [{
    type: Component,
    args: [{
      selector: "dg-component-empty",
      template: ` <p>Current component has not been documented.</p> `,
      host: {
        class: "dg-component-empty"
      },
      standalone: false
    }]
  }], () => [], null);
})();
var AssetsContentPathPipe = class _AssetsContentPathPipe {
  constructor(globalContext) {
    this.globalContext = globalContext;
  }
  transform(path) {
    return this.globalContext.getAssetsContentPath(path);
  }
  static {
    this.ɵfac = function AssetsContentPathPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AssetsContentPathPipe)(ɵɵdirectiveInject(GlobalContext, 16));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgAssetsContentPath",
      type: _AssetsContentPathPipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssetsContentPathPipe, [{
    type: Pipe,
    args: [{
      name: "dgAssetsContentPath",
      standalone: false
    }]
  }], () => [{
    type: GlobalContext
  }], null);
})();
var IsComponentDocPipe = class _IsComponentDocPipe {
  constructor() {
  }
  transform(docItem) {
    return !!docItem.importSpecifier;
  }
  static {
    this.ɵfac = function IsComponentDocPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IsComponentDocPipe)();
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgIsComponentDoc",
      type: _IsComponentDocPipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsComponentDocPipe, [{
    type: Pipe,
    args: [{
      name: "dgIsComponentDoc",
      standalone: false
    }]
  }], () => [], null);
})();
var DocViewerComponent = class _DocViewerComponent {
  get channel() {
    return this.navigationService.channel;
  }
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.navigationService = inject(NavigationService);
    this.pageTitle = inject(PageTitleService);
    this.tocService = inject(TocService);
    this.isSingle = signal(false, ...ngDevMode ? [{
      debugName: "isSingle"
    }] : []);
    this.hasContentToc = signal(false, ...ngDevMode ? [{
      debugName: "hasContentToc"
    }] : []);
    this.exampleComponentType = null;
    this.exampleModuleFactory = null;
    this.docItem$ = this.navigationService.docItem$.asObservable();
    this.docPages$ = this.navigationService.docPages$.asObservable();
    this.destroyed = new Subject();
  }
  ngOnInit() {
    if (this.route.snapshot.data) {
      this.isSingle.set(this.route.snapshot.data["single"]);
    }
    this.route.paramMap.subscribe((params) => {
      const id = params.get("id");
      if (id) {
        this.navigationService.selectDocItem(id);
        this.navigationService.resetShowSidebar();
      } else {
        const path = this.route.snapshot.routeConfig?.path;
        this.navigationService.selectDocItem(path);
      }
      if (this.navigationService.docItem) {
        this.pageTitle.title = "" + this.navigationService.docItem.title;
      } else {
        const firstDoc = this.navigationService.searchFirstDocItem();
        if (firstDoc) {
          this.router.navigate(["./" + firstDoc.path], {
            relativeTo: this.route
          });
        }
      }
    });
    combineLatest([this.navigationService.docItem$, this.tocService.links$]).pipe(takeUntil(this.destroyed)).subscribe((result) => {
      this.hasContentToc.set(result[0].toc === "content" && result[1].length > 0);
    });
  }
  close() {
    if (this.navigationService.showSidebar) {
      this.navigationService.toggleSidebar();
    }
  }
  ngOnDestroy() {
    this.destroyed.next();
    this.destroyed.complete();
  }
  static {
    this.ɵfac = function DocViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocViewerComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _DocViewerComponent,
      selectors: [["dg-doc-viewer"]],
      viewQuery: function DocViewerComponent_Query(rf, ctx) {
        if (rf & 1) {
          ɵɵviewQuery(_c12, 5);
        }
        if (rf & 2) {
          let _t;
          ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tableOfContents = _t.first);
        }
      },
      hostVars: 6,
      hostBindings: function DocViewerComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-doc-viewer", true)("dg-doc-viewer--single", ctx.isSingle())("dg-doc-viewer--toc", ctx.hasContentToc());
        }
      },
      standalone: false,
      decls: 3,
      vars: 3,
      consts: [[1, "dg-doc-viewer-backdrop", 3, "click"], [3, "docItem"], [1, "dg-doc-viewer-inner"], [1, "dg-spring"], [1, "dg-doc-viewer-inner-content"], [3, "title", "subtitle"], [3, "url"], [3, "docPages"], [1, "dg-mt-4", 3, "docItem"]],
      template: function DocViewerComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, DocViewerComponent_Conditional_0_Template, 5, 3);
          ɵɵpipe(1, "async");
          ɵɵelementStart(2, "div", 0);
          ɵɵlistener("click", function DocViewerComponent_Template_div_click_2_listener() {
            return ctx.close();
          });
          ɵɵelementEnd();
        }
        if (rf & 2) {
          let tmp_0_0;
          ɵɵconditional((tmp_0_0 = ɵɵpipeBind1(1, 1, ctx.docItem$)) ? 0 : -1, tmp_0_0);
        }
      },
      dependencies: [FooterComponent, DocHeaderComponent, ContentViewerComponent, DocMetaComponent, DocPagesLinksComponent, TableOfContentsComponent, ComponentViewerComponent, AsyncPipe, AssetsContentPathPipe, IsComponentDocPipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocViewerComponent, [{
    type: Component,
    args: [{
      selector: "dg-doc-viewer",
      standalone: false,
      host: {
        "[class.dg-doc-viewer]": "true",
        "[class.dg-doc-viewer--single]": "isSingle()",
        "[class.dg-doc-viewer--toc]": "hasContentToc()"
      },
      template: '@if (docItem$ | async; as docItem) {\n  @if (docItem | dgIsComponentDoc) {\n    <dg-component-viewer [docItem]="docItem"></dg-component-viewer>\n  } @else {\n    <div class="dg-doc-viewer-inner">\n      <div class="dg-doc-viewer-inner-content">\n        <dg-doc-header [title]="docItem.title!" [subtitle]="docItem.subtitle!"></dg-doc-header>\n        <dg-content-viewer [url]="docItem.contentPath! | dgAssetsContentPath"> </dg-content-viewer>\n        @if (docPages$ | async; as docPages) {\n          <dg-doc-pages-links [docPages]="docPages"></dg-doc-pages-links>\n        }\n        <dg-doc-meta class="dg-mt-4" [docItem]="docItem"></dg-doc-meta>\n      </div>\n      @if (hasContentToc()) {\n        <dg-toc></dg-toc>\n      }\n    </div>\n  }\n  <div class="dg-spring"></div>\n  <dg-footer></dg-footer>\n}\n<div class="dg-doc-viewer-backdrop" (click)="close()"></div>\n'
    }]
  }], () => [], {
    tableOfContents: [{
      type: ViewChild,
      args: ["toc"]
    }]
  });
})();
var DocViewerHomeComponent = class _DocViewerHomeComponent {
  constructor(navigationService, route, router) {
    this.destroy$ = new Subject();
    navigationService.docItem$.pipe(takeUntil(this.destroy$)).subscribe((docItem) => {
      if (docItem) {
        let redirectTo = "./empty";
        if (docItem.overview) {
          redirectTo = "./overview";
        } else if (docItem.examples && docItem.examples.length > 0) {
          redirectTo = "./examples";
        } else if (docItem.api) {
          redirectTo = "./api";
        }
        if (redirectTo) {
          router.navigate([redirectTo], {
            relativeTo: route,
            replaceUrl: true
          });
        }
      }
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.ɵfac = function DocViewerHomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocViewerHomeComponent)(ɵɵdirectiveInject(NavigationService), ɵɵdirectiveInject(ActivatedRoute), ɵɵdirectiveInject(Router));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _DocViewerHomeComponent,
      selectors: [["doc-viewer-home"]],
      standalone: false,
      decls: 0,
      vars: 0,
      template: function DocViewerHomeComponent_Template(rf, ctx) {
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocViewerHomeComponent, [{
    type: Component,
    args: [{
      selector: "doc-viewer-home",
      template: "",
      standalone: false
    }]
  }], () => [{
    type: NavigationService
  }, {
    type: ActivatedRoute
  }, {
    type: Router
  }], null);
})();
var ComponentOverviewComponent = class _ComponentOverviewComponent {
  constructor() {
    this.componentViewer = inject(ComponentViewerComponent);
    this.global = inject(GlobalContext);
  }
  ngOnInit() {
    this.contentUrl = this.global.getAssetsContentPath(`overviews/${this.componentViewer.docItem().importSpecifier}/${this.global.locale}.html`);
  }
  static {
    this.ɵfac = function ComponentOverviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ComponentOverviewComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ComponentOverviewComponent,
      selectors: [["dg-component-overview"]],
      viewQuery: function ComponentOverviewComponent_Query(rf, ctx) {
        if (rf & 1) {
          ɵɵviewQuery(_c12, 5);
        }
        if (rf & 2) {
          let _t;
          ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tableOfContents = _t.first);
        }
      },
      hostAttrs: [1, "dg-component-overview"],
      standalone: false,
      decls: 2,
      vars: 2,
      consts: [["toc", ""], [1, "dg-doc-viewer-inner-content", 3, "url"]],
      template: function ComponentOverviewComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelement(0, "dg-content-viewer", 1);
          ɵɵconditionalCreate(1, ComponentOverviewComponent_Conditional_1_Template, 2, 0, "dg-toc");
        }
        if (rf & 2) {
          ɵɵproperty("url", ctx.contentUrl);
          ɵɵadvance();
          ɵɵconditional(ctx.componentViewer.docItem().toc === "content" ? 1 : -1);
        }
      },
      dependencies: [ContentViewerComponent, TableOfContentsComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComponentOverviewComponent, [{
    type: Component,
    args: [{
      selector: "dg-component-overview",
      host: {
        class: "dg-component-overview"
      },
      standalone: false,
      template: `<dg-content-viewer class="dg-doc-viewer-inner-content" [url]="contentUrl"> </dg-content-viewer>
@if (componentViewer.docItem().toc === 'content') {
  <dg-toc #toc></dg-toc>
}
`
    }]
  }], () => [], {
    tableOfContents: [{
      type: ViewChild,
      args: ["toc"]
    }]
  });
})();
var IsNgContentChildKindPipe = class _IsNgContentChildKindPipe {
  constructor() {
  }
  transform(kind) {
    return kind === "ContentChild" || kind === "ContentChildren";
  }
  static {
    this.ɵfac = function IsNgContentChildKindPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IsNgContentChildKindPipe)();
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgIsContentChildKind",
      type: _IsNgContentChildKindPipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsNgContentChildKindPipe, [{
    type: Pipe,
    args: [{
      name: "dgIsContentChildKind",
      standalone: false
    }]
  }], () => [], null);
})();
var PropertyNamePipe = class _PropertyNamePipe {
  constructor() {
  }
  transform(property) {
    const ngContentChildKind = new IsNgContentChildKindPipe();
    const isContentChild = ngContentChildKind.transform(property.kind);
    const name = property.aliasName || property.name;
    if (isContentChild) {
      return `#${name}`;
    } else if (property.kind === "Output") {
      return `(${name})`;
    } else {
      return `${name}`;
    }
  }
  static {
    this.ɵfac = function PropertyNamePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PropertyNamePipe)();
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgPropertyName",
      type: _PropertyNamePipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PropertyNamePipe, [{
    type: Pipe,
    args: [{
      name: "dgPropertyName",
      standalone: false
    }]
  }], () => [], null);
})();
var ComponentApiComponent = class _ComponentApiComponent {
  constructor() {
    this.apiDeclarations = signal(void 0, ...ngDevMode ? [{
      debugName: "apiDeclarations"
    }] : []);
    this.componentViewer = inject(ComponentViewerComponent);
    this.global = inject(GlobalContext);
    this.http = inject(HttpClient);
    this.ngZone = inject(NgZone);
    this.elementRef = inject(ElementRef);
    this.tocService = inject(TocService);
  }
  ngOnInit() {
    const apiUrl = this.global.getAssetsContentPath(`api-docs/${this.componentViewer.docItem().importSpecifier}/${this.global.locale}.json`);
    this.http.get(apiUrl).subscribe({
      next: (data) => {
        this.apiDeclarations.set(data);
        if (this.elementRef.nativeElement) {
          setTimeout(() => {
            this.tocService.generateToc(this.elementRef.nativeElement);
          });
        }
      }
    });
  }
  static {
    this.ɵfac = function ComponentApiComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ComponentApiComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ComponentApiComponent,
      selectors: [["dg-component-api"]],
      hostAttrs: [1, "dg-component-api"],
      standalone: false,
      features: [ɵɵProvidersFeature([TocService])],
      decls: 2,
      vars: 1,
      consts: [["toc", ""], [1, "dg-doc-content"], [1, "dg-component-api-content", "dg-doc-content"], [1, "dg-component-api-toc"], [1, "dg-api-header"], [1, "name", 3, "id"], [1, "dg-api-description", 3, "innerHTML"], [1, "dg-section"], [1, "section-title"], [1, "dg-api-property-table"], [1, "dg-api-property-header-row"], [1, "dg-api-property-name-th"], [1, "dg-api-property-type-th"], [1, "dg-api-property-default-th"], [1, "dg-api-property-description-th"], [1, "dg-api-property-row"], [1, "dg-api-property-name-cell"], [1, "dg-api-property-type-cell"], [1, "dg-api-property-default-cell"], [1, "dg-api-property-description-cell", 3, "innerHTML"], ["colspan", "4"], [1, "dg-api-methods-table"], [1, "dg-api-methods-type-th"], [1, "dg-api-method-parameter"], [1, "dg-api-method-parameter-head"], [1, "dg-api-method-parameter-list"], [1, "dg-api-no-method-parameter"], [1, "dg-api-method-return-value"], [1, "dg-api-method-parameter-type"], [1, "dg-api-method-parameter-description"], [1, "dg-api-method-parameter-item"], ["colspan", "3"]],
      template: function ComponentApiComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, ComponentApiComponent_Conditional_0_Template, 5, 0)(1, ComponentApiComponent_Conditional_1_Template, 2, 0, "div", 1);
        }
        if (rf & 2) {
          ɵɵconditional(ctx.apiDeclarations() ? 0 : 1);
        }
      },
      dependencies: [TableOfContentsComponent, PropertyNamePipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComponentApiComponent, [{
    type: Component,
    args: [{
      selector: "dg-component-api",
      providers: [TocService],
      host: {
        class: "dg-component-api"
      },
      standalone: false,
      template: `<!-- <dg-content-viewer [url]="contentUrl"> </dg-content-viewer> -->
@if (apiDeclarations()) {
  <div class="dg-component-api-content dg-doc-content">
    @for (apiDeclaration of apiDeclarations(); track apiDeclaration.name) {
      <div class="dg-api-header">
        <h1 class="name" id="{{ apiDeclaration.name }}">{{ apiDeclaration.name }}</h1>
        <label class="type-label dg-label {{ apiDeclaration.type }}">{{ apiDeclaration.type }}</label>
      </div>
      @if (apiDeclaration.description) {
        <div class="dg-api-description" [innerHTML]="apiDeclaration.description"></div>
      }
      <!-- <div *ngIf="apiDeclaration.selector">Selector: <code>{{apiDeclaration.selector}}</code></div>
      <div *ngIf="apiDeclaration.exportAs">Exported as: {{apiDeclaration.exportAs}}</div> -->
      @if (apiDeclaration.properties && apiDeclaration.properties.length) {
        <div class="dg-section">
          <div class="section-title">Properties</div>
          <table class="dg-api-property-table">
            <thead>
              <tr class="dg-api-property-header-row">
                <th class="dg-api-property-name-th">Name</th>
                <th class="dg-api-property-type-th">Type</th>
                <th class="dg-api-property-default-th">Default</th>
                <th class="dg-api-property-description-th">Description</th>
              </tr>
            </thead>
            <tbody>
              @for (property of apiDeclaration.properties; track property.name) {
                <tr class="dg-api-property-row">
                  <td class="dg-api-property-name-cell">
                    <label>{{ property | dgPropertyName }}</label>
                  </td>
                  <td class="dg-api-property-type-cell">
                    <label>{{ property.type }}</label>
                  </td>
                  <td class="dg-api-property-default-cell">
                    {{ property.default || '-' }}
                  </td>
                  <td class="dg-api-property-description-cell" [innerHTML]="property.description"></td>
                </tr>
              }
              @if (!apiDeclaration.properties || apiDeclaration.properties.length === 0) {
                <tr>
                  <td colspan="4">None</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
      @if (apiDeclaration.methods && apiDeclaration.methods.length) {
        <div class="dg-section">
          <div class="section-title">Methods</div>
          <table class="dg-api-methods-table">
            <thead>
              <tr class="dg-api-property-header-row">
                <th class="dg-api-property-name-th">Name</th>
                <th class="dg-api-methods-type-th">Type</th>
                <th class="dg-api-property-description-th">Description</th>
              </tr>
            </thead>
            <tbody>
              @for (method of apiDeclaration.methods; track method.name) {
                <tr class="dg-api-property-row">
                  <td class="dg-api-property-name-cell">
                    <label>{{ method.name }}</label>
                  </td>
                  <td class="dg-api-property-type-cell">
                    <div class="dg-api-method-parameter">
                      <div class="dg-api-method-parameter-head">Parameters:</div>
                      <div class="dg-api-method-parameter-list">
                        @if (method.parameters && method.parameters.length) {
                          @for (item of method.parameters; track item.name) {
                            <div class="dg-api-method-parameter-item">
                              <span class="dg-api-method-parameter-type">{{ item.name }}: {{ item.type }}</span>
                              @if (item.description || item.comment) {
                                <span class="dg-api-method-parameter-description">{{ item.description || item.comment }}</span>
                              }
                            </div>
                          }
                        } @else {
                          <div class="dg-api-no-method-parameter">None</div>
                        }
                      </div>
                    </div>
                    <div class="dg-api-method-parameter">
                      <div class="dg-api-method-parameter-head">Return:</div>
                      <div class="dg-api-method-return-value">
                        <span class="dg-api-method-parameter-type">{{ method.returnValue?.type }}</span>
                        <span class="dg-api-method-parameter-description">{{ method.returnValue?.description }}</span>
                      </div>
                    </div>
                  </td>
                  <td class="dg-api-property-description-cell" [innerHTML]="method.description"></td>
                </tr>
              }
              @if (!apiDeclaration.methods || apiDeclaration.methods.length === 0) {
                <tr>
                  <td colspan="3">None</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    }
  </div>
  <dg-toc #toc class="dg-component-api-toc"></dg-toc>
} @else {
  <div class="dg-doc-content">Loading...</div>
}
`
    }]
  }], () => [], null);
})();
var ComponentExamplesComponent = class _ComponentExamplesComponent {
  get examples() {
    return this.componentViewer.docItem().examples || [];
  }
  constructor() {
    this.componentViewer = inject(ComponentViewerComponent);
    this.navigationService = inject(NavigationService);
  }
  ngOnInit() {
  }
  static {
    this.ɵfac = function ComponentExamplesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ComponentExamplesComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ComponentExamplesComponent,
      selectors: [["dg-component-examples"]],
      hostAttrs: [1, "dg-examples"],
      standalone: false,
      decls: 2,
      vars: 0,
      consts: [[3, "name"]],
      template: function ComponentExamplesComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵrepeaterCreate(0, ComponentExamplesComponent_For_1_Template, 1, 1, "dg-example-viewer", 0, ɵɵrepeaterTrackByIdentity);
        }
        if (rf & 2) {
          ɵɵrepeater(ctx.examples);
        }
      },
      dependencies: [ExampleViewerComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComponentExamplesComponent, [{
    type: Component,
    args: [{
      selector: "dg-component-examples",
      host: {
        class: "dg-examples"
      },
      standalone: false,
      template: '@for (example of examples; track example) {\n  <dg-example-viewer [name]="example"></dg-example-viewer>\n}\n'
    }]
  }], () => [], null);
})();
var HeroActionClassPipe = class _HeroActionClassPipe {
  constructor() {
  }
  transform(action) {
    return [`dg-btn-${action.btnType || "primary-light"}`, "dg-btn-xlg", `dg-btn-${action.btnShape || "round"}`];
  }
  static {
    this.ɵfac = function HeroActionClassPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HeroActionClassPipe)();
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "dgHeroActionClass",
      type: _HeroActionClassPipe,
      pure: true,
      standalone: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroActionClassPipe, [{
    type: Pipe,
    args: [{
      name: "dgHeroActionClass",
      standalone: false
    }]
  }], () => [], null);
})();
var HomeComponent = class _HomeComponent {
  get bannerImgSrc() {
    const banner = this.global.homeMeta.hero.banner;
    if (banner) {
      if (typeof banner === "string") {
        return banner;
      }
      if (Array.isArray(banner)) {
        if (banner.length === 1) {
          return banner[0];
        }
        if (banner.length === 2) {
          if (this.global.isDarkTheme()) {
            return banner[1];
          } else {
            return banner[0];
          }
        }
        return false;
      }
      return false;
    }
    return false;
  }
  constructor() {
    this.global = inject(GlobalContext);
    this.router = inject(Router);
    this.navigationService = inject(NavigationService);
    this.pageTitle = inject(PageTitleService);
    this.hasHome = false;
    if (!this.global.homeMeta) {
      if (this.global.config.mode === "full") {
        const channels = this.navigationService.getChannels();
        if (channels && channels[0].path && !channels[0].isExternal) {
          this.router.navigateByUrl(channels[0].path, {
            replaceUrl: true
          });
        }
      } else {
        const docItem = this.navigationService.searchFirstDocItem();
        if (docItem) {
          this.router.navigateByUrl(docItem.path, {
            replaceUrl: true
          });
        }
      }
      return;
    }
    this.pageTitle.title = new TranslatePipe(this.global).transform("HOME");
    this.hasHome = true;
  }
  ngOnInit() {
  }
  static {
    this.ɵfac = function HomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _HomeComponent,
      selectors: [["dg-home"]],
      hostAttrs: [1, "dg-home"],
      standalone: false,
      decls: 4,
      vars: 3,
      consts: [[1, "dg-hero"], [1, "dg-features"], [1, "dg-extra-content"], [1, "dg-hero-launch"], [1, "dg-launch-title"], [1, "dg-launch-description"], [1, "dg-launch-actions"], [1, "dg-launch-action", "dg-btn", 3, "ngClass", "href"], [1, "dg-hero-banner"], [3, "src"], [1, "dg-feature"], ["alt", "", 3, "src"], [1, "dg-feature-title"], [1, "dg-feature-description", 3, "innerHTML"], [3, "url"]],
      template: function HomeComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, HomeComponent_Conditional_0_Template, 11, 5, "div", 0);
          ɵɵconditionalCreate(1, HomeComponent_Conditional_1_Template, 3, 0, "div", 1);
          ɵɵconditionalCreate(2, HomeComponent_Conditional_2_Template, 3, 3, "div", 2);
          ɵɵelement(3, "dg-footer");
        }
        if (rf & 2) {
          ɵɵconditional(ctx.global.homeMeta.hero ? 0 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.global.homeMeta.features && ctx.global.homeMeta.features.length > 0 ? 1 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.global.homeMeta.contentPath ? 2 : -1);
        }
      },
      dependencies: [NgClass, FooterComponent, ContentViewerComponent, AssetsContentPathPipe, HeroActionClassPipe],
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{
      selector: "dg-home",
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "dg-home"
      },
      standalone: false,
      template: '@if (global.homeMeta.hero) {\n  <div class="dg-hero">\n    <div class="dg-hero-launch">\n      <h1 class="dg-launch-title">{{ global.homeMeta.hero.title }}</h1>\n      <p class="dg-launch-description">{{ global.homeMeta.hero.description }}</p>\n      <div class="dg-launch-actions">\n        @for (item of global.homeMeta.hero.actions; track item.text) {\n          <a class="dg-launch-action dg-btn" [ngClass]="item | dgHeroActionClass" [href]="item.link">\n            {{ item.text }}\n          </a>\n        }\n      </div>\n    </div>\n    <div class="dg-hero-banner" [style.backgroundColor]="global.homeMeta.hero.backgroundColor">\n      @if (bannerImgSrc) {\n        <img [src]="bannerImgSrc" />\n      }\n    </div>\n  </div>\n}\n\n@if (global.homeMeta.features && global.homeMeta.features.length > 0) {\n  <div class="dg-features">\n    @for (item of global.homeMeta.features; track item.title) {\n      <div class="dg-feature">\n        <img [src]="item.icon" alt="" />\n        <div class="dg-feature-title">\n          {{ item.title }}\n        </div>\n        <div class="dg-feature-description" [innerHTML]="item.description"></div>\n      </div>\n    }\n  </div>\n}\n@if (global.homeMeta.contentPath) {\n  <div class="dg-extra-content">\n    <dg-content-viewer [url]="global.homeMeta.contentPath | dgAssetsContentPath"></dg-content-viewer>\n  </div>\n}\n\n<dg-footer></dg-footer>\n'
    }]
  }], () => [], null);
})();
var ExampleIsolatedViewerComponent = class _ExampleIsolatedViewerComponent {
  constructor() {
    this.name = signal("", ...ngDevMode ? [{
      debugName: "name"
    }] : []);
    this.route = inject(ActivatedRoute);
    this.pageTitle = inject(PageTitleService);
  }
  ngOnInit() {
    this.name.set(this.route.snapshot.paramMap.get("name"));
    this.pageTitle.title = `Example - ${this.name}`;
  }
  static {
    this.ɵfac = function ExampleIsolatedViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExampleIsolatedViewerComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ExampleIsolatedViewerComponent,
      selectors: [["dg-example-isolated-viewer"]],
      standalone: false,
      decls: 1,
      vars: 1,
      consts: [[3, "name"]],
      template: function ExampleIsolatedViewerComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelement(0, "dg-example-renderer", 0);
        }
        if (rf & 2) {
          ɵɵproperty("name", ctx.name());
        }
      },
      dependencies: [ExampleRendererComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExampleIsolatedViewerComponent, [{
    type: Component,
    args: [{
      selector: "dg-example-isolated-viewer",
      standalone: false,
      template: '<dg-example-renderer [name]="name()"></dg-example-renderer>\n'
    }]
  }], () => [], null);
})();
var ThemesSelectorComponent = class _ThemesSelectorComponent {
  constructor(global, navigationService) {
    this.global = global;
    this.navigationService = navigationService;
    this.isNavbar = true;
    this.cacheKey = "docgeni-theme";
    this.isDropdownOpen = false;
    this.docgeniTheme = DocgeniTheme;
    this.themesMap = {
      [DocgeniTheme.light]: {
        key: DocgeniTheme.light,
        name: "亮色主题",
        icon: "lightTheme"
      },
      [DocgeniTheme.dark]: {
        key: DocgeniTheme.dark,
        name: "暗黑主题",
        icon: "darkTheme"
      },
      [DocgeniTheme.system]: {
        key: DocgeniTheme.system,
        name: "跟随系统",
        icon: "systemTheme"
      }
    };
    this.themes = [this.themesMap[DocgeniTheme.light], this.themesMap[DocgeniTheme.dark], this.themesMap[DocgeniTheme.system]];
  }
  openDropdown() {
    this.isDropdownOpen = true;
  }
  closeDropdown() {
    this.isDropdownOpen = false;
  }
  ngOnInit() {
    this.theme = this.global.theme();
  }
  setTheme(theme) {
    this.theme = theme;
    this.global.setTheme(this.theme);
  }
  selectTheme(theme) {
    this.setTheme(theme);
    this.isDropdownOpen = false;
  }
  toggleTheme() {
    if (this.theme === DocgeniTheme.dark) {
      this.setTheme(DocgeniTheme.light);
    } else if (this.theme === DocgeniTheme.light) {
      this.setTheme(DocgeniTheme.dark);
    } else {
    }
  }
  static {
    this.ɵfac = function ThemesSelectorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ThemesSelectorComponent)(ɵɵdirectiveInject(GlobalContext), ɵɵdirectiveInject(NavigationService));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ThemesSelectorComponent,
      selectors: [["dg-themes-selector"]],
      hostVars: 2,
      hostBindings: function ThemesSelectorComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          ɵɵlistener("mouseenter", function ThemesSelectorComponent_mouseenter_HostBindingHandler() {
            return ctx.openDropdown();
          })("mouseleave", function ThemesSelectorComponent_mouseleave_HostBindingHandler() {
            return ctx.closeDropdown();
          });
        }
        if (rf & 2) {
          ɵɵclassProp("dg-themes-selector", ctx.isNavbar);
        }
      },
      standalone: false,
      decls: 3,
      vars: 8,
      consts: [["type", "button", 1, "action-icon", 3, "click", "ngClass"], [3, "iconName", "ngClass"], [1, "themes-container"], [1, "themes-menu"], [1, "theme", 3, "ngClass"], [1, "theme", 3, "click", "ngClass"]],
      template: function ThemesSelectorComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelementStart(0, "button", 0);
          ɵɵlistener("click", function ThemesSelectorComponent_Template_button_click_0_listener() {
            return ctx.toggleTheme();
          });
          ɵɵelement(1, "dg-icon", 1);
          ɵɵelementEnd();
          ɵɵconditionalCreate(2, ThemesSelectorComponent_Conditional_2_Template, 4, 0, "div", 2);
        }
        if (rf & 2) {
          ɵɵproperty("ngClass", ɵɵpureFunction1(4, _c1, !!ctx.isDropdownOpen));
          ɵɵadvance();
          ɵɵproperty("iconName", ctx.themesMap[ctx.theme] == null ? null : ctx.themesMap[ctx.theme].icon)("ngClass", ɵɵpureFunction1(6, _c13, ctx.theme === ctx.docgeniTheme.system));
          ɵɵadvance();
          ɵɵconditional(!!ctx.isDropdownOpen ? 2 : -1);
        }
      },
      dependencies: [NgClass, IconComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemesSelectorComponent, [{
    type: Component,
    args: [{
      selector: "dg-themes-selector",
      standalone: false,
      template: '<button type="button" class="action-icon" [ngClass]="{ active: !!isDropdownOpen }" (click)="toggleTheme()">\n  <dg-icon [iconName]="themesMap[theme]?.icon!" [ngClass]="{ system: theme === docgeniTheme.system }"></dg-icon>\n</button>\n\n@if (!!isDropdownOpen) {\n  <div class="themes-container">\n    <div class="themes-menu">\n      @for (item of themes; track item) {\n        <div class="theme" [ngClass]="{ active: item.key === theme }" (click)="selectTheme(item.key)">\n          {{ item.name }}\n        </div>\n      }\n    </div>\n  </div>\n}\n'
    }]
  }], () => [{
    type: GlobalContext
  }, {
    type: NavigationService
  }], {
    isNavbar: [{
      type: HostBinding,
      args: ["class.dg-themes-selector"]
    }],
    openDropdown: [{
      type: HostListener,
      args: ["mouseenter"]
    }],
    closeDropdown: [{
      type: HostListener,
      args: ["mouseleave"]
    }]
  });
})();
var NavbarComponent = class _NavbarComponent {
  constructor(global, navigationService, elementRef) {
    this.global = global;
    this.navigationService = navigationService;
    this.elementRef = elementRef;
    this.isNavbar = true;
    this.showNav = false;
  }
  ngOnInit() {
    this.channels = this.navigationService.getChannels();
    this.elementRef.nativeElement.classList.add(this.global.config.theme);
  }
  toggleNavbar() {
    this.showNav = !this.showNav;
  }
  static {
    this.ɵfac = function NavbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NavbarComponent)(ɵɵdirectiveInject(GlobalContext), ɵɵdirectiveInject(NavigationService), ɵɵdirectiveInject(ElementRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _NavbarComponent,
      selectors: [["dg-navbar"]],
      hostVars: 4,
      hostBindings: function NavbarComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-navbar", ctx.isNavbar)("show", ctx.showNav);
        }
      },
      standalone: false,
      decls: 19,
      vars: 9,
      consts: [[1, "navbar-brand"], [1, "title", 3, "routerLink"], [1, "nav", "nav-spacer"], [1, "navbar-toggler", "dg-btn", "dg-btn-primary", 3, "click"], ["iconName", "list"], [1, "nav"], [1, "spacer"], [1, "action-items"], [1, "action-item", "search-container"], [1, "action-icon-item"], ["target", "_blank", 1, "action-icon-item", 3, "href"], ["target", "_blank", 3, "href"], ["routerLinkActive", "active", 3, "routerLink"], ["iconName", "external"], ["type", "button", 1, "action-icon"], ["iconName", "github"]],
      template: function NavbarComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelementStart(0, "div", 0);
          ɵɵelement(1, "dg-logo");
          ɵɵelementStart(2, "a", 1);
          ɵɵtext(3);
          ɵɵelementEnd()();
          ɵɵelementStart(4, "div", 2)(5, "a");
          ɵɵtext(6, " ");
          ɵɵelementEnd()();
          ɵɵelementStart(7, "button", 3);
          ɵɵlistener("click", function NavbarComponent_Template_button_click_7_listener() {
            return ctx.toggleNavbar();
          });
          ɵɵelement(8, "dg-icon", 4);
          ɵɵelementEnd();
          ɵɵelementStart(9, "div", 5);
          ɵɵrepeaterCreate(10, NavbarComponent_For_11_Template, 2, 1, null, null, ɵɵrepeaterTrackByIdentity);
          ɵɵelementEnd();
          ɵɵelement(12, "div", 6);
          ɵɵelementStart(13, "div", 7);
          ɵɵconditionalCreate(14, NavbarComponent_Conditional_14_Template, 1, 0, "dg-search", 8);
          ɵɵpipe(15, "dgIsFull");
          ɵɵconditionalCreate(16, NavbarComponent_Conditional_16_Template, 1, 0, "dg-locales-selector", 9);
          ɵɵconditionalCreate(17, NavbarComponent_Conditional_17_Template, 1, 0, "dg-themes-selector", 9);
          ɵɵconditionalCreate(18, NavbarComponent_Conditional_18_Template, 3, 2, "a", 10);
          ɵɵelementEnd();
        }
        if (rf & 2) {
          ɵɵadvance(2);
          ɵɵproperty("routerLink", ɵɵpureFunction0(8, _c3));
          ɵɵadvance();
          ɵɵtextInterpolate(ctx.global.config.title);
          ɵɵadvance(7);
          ɵɵrepeater(ctx.channels);
          ɵɵadvance(4);
          ɵɵconditional(ɵɵpipeBind1(15, 6, ctx.global.config.mode) ? 14 : -1);
          ɵɵadvance(2);
          ɵɵconditional(ctx.global.config.locales && ctx.global.config.locales.length > 1 ? 16 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.global.config.switchTheme ? 17 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.global.config.repoUrl ? 18 : -1);
        }
      },
      dependencies: [RouterLink, RouterLinkActive, IconComponent, LocalesSelectorComponent, ThemesSelectorComponent, LogoComponent, SearchComponent, IsModeFullPipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavbarComponent, [{
    type: Component,
    args: [{
      selector: "dg-navbar",
      standalone: false,
      template: `<div class="navbar-brand">
  <dg-logo></dg-logo>
  <a [routerLink]="['/']" class="title">{{ global.config.title }}</a>
</div>
<div class="nav nav-spacer">
  <a>&nbsp;</a>
</div>

<button class="navbar-toggler dg-btn dg-btn-primary" (click)="toggleNavbar()"><dg-icon iconName="list"></dg-icon></button>
<div class="nav">
  @for (channel of channels; track channel) {
    @if (channel.isExternal) {
      <a href="{{ channel.path }}" target="_blank">{{ channel.title }} <dg-icon iconName="external"></dg-icon> </a>
    } @else {
      <a [routerLink]="channel.path" routerLinkActive="active">{{ channel.title }}</a>
    }
  }
</div>
<div class="spacer"></div>
<div class="action-items">
  @if (global.config.mode | dgIsFull) {
    <dg-search class="action-item search-container"></dg-search>
  }
  @if (global.config.locales && global.config.locales.length > 1) {
    <dg-locales-selector class="action-icon-item"></dg-locales-selector>
  }
  @if (global.config.switchTheme) {
    <dg-themes-selector class="action-icon-item"></dg-themes-selector>
  }
  @if (global.config.repoUrl) {
    <a class="action-icon-item" href="{{ global.config.repoUrl }}" target="_blank">
      <button type="button" class="action-icon">
        <dg-icon iconName="github"></dg-icon>
      </button>
    </a>
  }
</div>
`
    }]
  }], () => [{
    type: GlobalContext
  }, {
    type: NavigationService
  }, {
    type: ElementRef
  }], {
    isNavbar: [{
      type: HostBinding,
      args: ["class.dg-navbar"]
    }],
    showNav: [{
      type: HostBinding,
      args: ["class.show"]
    }]
  });
})();
var ActualRootComponent = class _ActualRootComponent {
  constructor() {
    this.global = inject(GlobalContext);
    this.navigationService = inject(NavigationService);
  }
  static {
    this.ɵfac = function ActualRootComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ActualRootComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ActualRootComponent,
      selectors: [["dg-root-actual"]],
      hostAttrs: [1, "dg-main", "dg-layout"],
      hostVars: 4,
      hostBindings: function ActualRootComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          ɵɵclassProp("dg-scroll-container", ctx.global.config.mode === "lite")("dg-sidebar-show", ctx.navigationService.showSidebar);
        }
      },
      standalone: false,
      decls: 5,
      vars: 6,
      consts: [[3, "menus"]],
      template: function ActualRootComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵconditionalCreate(0, ActualRootComponent_Conditional_0_Template, 1, 0, "dg-navbar");
          ɵɵpipe(1, "dgIsFull");
          ɵɵconditionalCreate(2, ActualRootComponent_Conditional_2_Template, 1, 1, "dg-sidebar", 0);
          ɵɵpipe(3, "dgIsLite");
          ɵɵelement(4, "router-outlet");
        }
        if (rf & 2) {
          ɵɵconditional(ɵɵpipeBind1(1, 2, ctx.global.config.mode) ? 0 : -1);
          ɵɵadvance(2);
          ɵɵconditional(ɵɵpipeBind1(3, 4, ctx.global.config.mode) ? 2 : -1);
        }
      },
      dependencies: [RouterOutlet, NavbarComponent, SidebarComponent, IsModeLitePipe, IsModeFullPipe],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ActualRootComponent, [{
    type: Component,
    args: [{
      selector: "dg-root-actual",
      standalone: false,
      host: {
        class: "dg-main dg-layout",
        "[class.dg-scroll-container]": "global.config.mode === 'lite'",
        "[class.dg-sidebar-show]": "navigationService.showSidebar"
      },
      template: '@if (global.config.mode | dgIsFull) {\n  <dg-navbar></dg-navbar>\n}\n@if (global.config.mode | dgIsLite) {\n  <dg-sidebar [menus]="navigationService.navs"></dg-sidebar>\n}\n<router-outlet></router-outlet>\n'
    }]
  }], () => [], null);
})();
var RootComponent = class _RootComponent {
  constructor() {
    this.global = inject(GlobalContext);
    this.navigationService = inject(NavigationService);
  }
  static {
    this.ɵfac = function RootComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RootComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _RootComponent,
      selectors: [["dg-root"]],
      standalone: false,
      decls: 1,
      vars: 0,
      template: function RootComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelement(0, "router-outlet");
        }
      },
      dependencies: [RouterOutlet],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RootComponent, [{
    type: Component,
    args: [{
      selector: "dg-root",
      template: "<router-outlet></router-outlet>",
      standalone: false
    }]
  }], () => [], null);
})();
var componentChildrenRoutes = [{
  path: "",
  component: DocViewerHomeComponent
}, {
  path: "overview",
  component: ComponentOverviewComponent
}, {
  path: "api",
  component: ComponentApiComponent
}, {
  path: "examples",
  component: ComponentExamplesComponent
}, {
  path: "empty",
  component: ComponentEmptyComponent
}, {
  path: "**",
  component: ComponentExamplesComponent
}];
var RouterResetService = class _RouterResetService {
  constructor(router, global) {
    this.router = router;
    this.global = global;
  }
  resetRoutes() {
    const config = this.router.config;
    const routes2 = [{
      path: "",
      component: HomeComponent
    }];
    const rootRoutes = [...this.global.config.locales.map((locale2) => {
      return {
        path: locale2.key,
        component: ActualRootComponent,
        children: routes2
      };
    }), {
      path: "",
      component: ActualRootComponent,
      children: routes2
    }, {
      path: "~examples/:name",
      component: ExampleIsolatedViewerComponent
    }];
    const channelPathToRoutes = {};
    const channelPathToHomeRoutes = {};
    let shouldRemoveHome = false;
    if (this.global.config.mode === "full") {
      const rootNavs = this.global.navs.filter((nav) => {
        return !nav.isExternal;
      });
      rootNavs.forEach((nav) => {
        if (nav.items) {
          const route = {
            path: nav.path,
            component: ChannelComponent,
            children: [{
              path: "",
              component: ChannelHomeComponent
            }]
          };
          channelPathToHomeRoutes[nav.path] = route.children[0];
          if (nav.lib) {
            route.children.push({
              path: ":id",
              component: DocViewerComponent,
              children: componentChildrenRoutes
            });
          }
          routes2.push(route);
          channelPathToRoutes[nav.path] = route;
        }
      });
      this.global.docItems.forEach((docItem) => {
        const route = docItem.importSpecifier ? {
          path: docItem.path,
          component: DocViewerComponent,
          children: componentChildrenRoutes
        } : {
          path: docItem.path,
          component: DocViewerComponent
        };
        const channelRoute = channelPathToRoutes[docItem.channelPath];
        if (channelRoute) {
          if (route.path === "" && channelRoute.children.includes(channelPathToHomeRoutes[channelRoute.path])) {
            channelRoute.children.splice(0, 1);
          }
          channelRoute.children.push(route);
        } else if (!docItem.importSpecifier) {
          route.data = {
            single: true
          };
          routes2.push(route);
        }
      });
    } else {
      this.global.docItems.forEach((docItem) => {
        const route = docItem.importSpecifier ? {
          path: docItem.path,
          component: DocViewerComponent,
          children: componentChildrenRoutes
        } : {
          path: docItem.path,
          component: DocViewerComponent
        };
        if (route.path === "") {
          shouldRemoveHome = true;
        }
        routes2.push(route);
      });
      if (shouldRemoveHome) {
        routes2.splice(0, 1);
      }
    }
    this.router.resetConfig([...config, ...rootRoutes, {
      path: "**",
      redirectTo: ""
    }]);
  }
  static {
    this.ɵfac = function RouterResetService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RouterResetService)(ɵɵinject(Router), ɵɵinject(GlobalContext));
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _RouterResetService,
      factory: _RouterResetService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RouterResetService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Router
  }, {
    type: GlobalContext
  }], null);
})();
var DOCGENI_INITIALIZER_PROVIDERS = [{
  provide: APP_INITIALIZER,
  useFactory: initializeDocgeniSite,
  deps: [GlobalContext, RouterResetService],
  multi: true
}];
function initializeDocgeniSite(globalContext, routerResetService) {
  return () => {
    return globalContext.initialize().then(() => {
      routerResetService.resetRoutes();
    });
  };
}
var COMPONENTS$1 = [NavbarComponent, FooterComponent, SidebarComponent, ExampleViewerComponent, ExampleRendererComponent, IconComponent, DocHeaderComponent, ContentViewerComponent, SourceCodeComponent, LabelComponent, LocalesSelectorComponent, ThemesSelectorComponent, AssetsContentPathPipe, LogoComponent, CopyComponent, IsComponentDocPipe, IsNgContentChildKindPipe, PropertyNamePipe, TranslatePipe, IsModeLitePipe, IsModeFullPipe, HeroActionClassPipe, DocMetaComponent, DocPagesLinksComponent, SearchComponent, HighlightPipe];
var DocgeniSharedModule = class _DocgeniSharedModule {
  static {
    this.ɵfac = function DocgeniSharedModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocgeniSharedModule)();
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _DocgeniSharedModule,
      declarations: [NavbarComponent, FooterComponent, SidebarComponent, ExampleViewerComponent, ExampleRendererComponent, IconComponent, DocHeaderComponent, ContentViewerComponent, SourceCodeComponent, LabelComponent, LocalesSelectorComponent, ThemesSelectorComponent, AssetsContentPathPipe, LogoComponent, CopyComponent, IsComponentDocPipe, IsNgContentChildKindPipe, PropertyNamePipe, TranslatePipe, IsModeLitePipe, IsModeFullPipe, HeroActionClassPipe, DocMetaComponent, DocPagesLinksComponent, SearchComponent, HighlightPipe],
      imports: [CommonModule, FormsModule, RouterModule, TableOfContentsComponent],
      exports: [CommonModule, FormsModule, RouterModule, NavbarComponent, FooterComponent, SidebarComponent, ExampleViewerComponent, ExampleRendererComponent, IconComponent, DocHeaderComponent, ContentViewerComponent, SourceCodeComponent, LabelComponent, LocalesSelectorComponent, ThemesSelectorComponent, AssetsContentPathPipe, LogoComponent, CopyComponent, IsComponentDocPipe, IsNgContentChildKindPipe, PropertyNamePipe, TranslatePipe, IsModeLitePipe, IsModeFullPipe, HeroActionClassPipe, DocMetaComponent, DocPagesLinksComponent, SearchComponent, HighlightPipe, TableOfContentsComponent]
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({
      providers: [provideHttpClient(withInterceptorsFromDi())],
      imports: [CommonModule, FormsModule, RouterModule, CommonModule, FormsModule, RouterModule]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocgeniSharedModule, [{
    type: NgModule,
    args: [{
      declarations: [...COMPONENTS$1],
      exports: [CommonModule, FormsModule, RouterModule, ...COMPONENTS$1, TableOfContentsComponent],
      imports: [CommonModule, FormsModule, RouterModule, TableOfContentsComponent],
      providers: [provideHttpClient(withInterceptorsFromDi())]
    }]
  }], null, null);
})();
var COMPONENTS = [ActualRootComponent, RootComponent, HomeComponent, ChannelComponent, ChannelHomeComponent, DocViewerComponent, DocViewerHomeComponent, ComponentViewerComponent, ComponentOverviewComponent, ComponentApiComponent, ComponentExamplesComponent, ComponentEmptyComponent, ExampleIsolatedViewerComponent];
var DocgeniPagesModule = class _DocgeniPagesModule {
  constructor(appRef) {
    this.appRef = appRef;
  }
  static {
    this.ɵfac = function DocgeniPagesModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocgeniPagesModule)(ɵɵinject(ApplicationRef));
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _DocgeniPagesModule,
      declarations: [ActualRootComponent, RootComponent, HomeComponent, ChannelComponent, ChannelHomeComponent, DocViewerComponent, DocViewerHomeComponent, ComponentViewerComponent, ComponentOverviewComponent, ComponentApiComponent, ComponentExamplesComponent, ComponentEmptyComponent, ExampleIsolatedViewerComponent],
      imports: [DocgeniSharedModule],
      exports: [ActualRootComponent, RootComponent, HomeComponent, ChannelComponent, ChannelHomeComponent, DocViewerComponent, DocViewerHomeComponent, ComponentViewerComponent, ComponentOverviewComponent, ComponentApiComponent, ComponentExamplesComponent, ComponentEmptyComponent, ExampleIsolatedViewerComponent]
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({
      imports: [DocgeniSharedModule]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocgeniPagesModule, [{
    type: NgModule,
    args: [{
      declarations: [...COMPONENTS],
      imports: [DocgeniSharedModule],
      providers: [],
      exports: [...COMPONENTS]
    }]
  }], () => [{
    type: ApplicationRef
  }], null);
})();
var DocgeniTemplateModule = class _DocgeniTemplateModule {
  constructor() {
  }
  static {
    this.ɵfac = function DocgeniTemplateModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocgeniTemplateModule)();
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _DocgeniTemplateModule,
      imports: [DocgeniSharedModule, DocgeniBuiltInModule, DocgeniPagesModule],
      exports: [DocgeniSharedModule, DocgeniPagesModule, DocgeniBuiltInModule]
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({
      providers: [{
        provide: CONFIG_TOKEN,
        useValue: DEFAULT_CONFIG
      }, provideHttpClient(withInterceptorsFromDi())],
      imports: [DocgeniSharedModule, DocgeniBuiltInModule, DocgeniPagesModule, DocgeniSharedModule, DocgeniPagesModule, DocgeniBuiltInModule]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocgeniTemplateModule, [{
    type: NgModule,
    args: [{
      declarations: [],
      exports: [DocgeniSharedModule, DocgeniPagesModule, DocgeniBuiltInModule],
      imports: [DocgeniSharedModule, DocgeniBuiltInModule, DocgeniPagesModule],
      providers: [{
        provide: CONFIG_TOKEN,
        useValue: DEFAULT_CONFIG
      }, provideHttpClient(withInterceptorsFromDi())]
    }]
  }], () => [], null);
})();
var actualRoutes = [{
  path: "",
  component: HomeComponent
}];
var routes = [...actualRoutes];
export {
  ActualRootComponent,
  AssetsContentPathPipe,
  BUILT_IN_COMPONENTS,
  CONFIG_TOKEN,
  ChannelComponent,
  ChannelHomeComponent,
  ChannelResolver,
  ComponentApiComponent,
  ComponentEmptyComponent,
  ComponentExamplesComponent,
  ComponentOverviewComponent,
  ComponentViewerComponent,
  ContentViewerComponent,
  CopierService,
  CopyComponent,
  DEFAULT_CONFIG,
  DOCGENI_INITIALIZER_PROVIDERS,
  DocHeaderComponent,
  DocMetaComponent,
  DocPagesLinksComponent,
  DocViewerComponent,
  DocViewerHomeComponent,
  DocgeniBuiltInComponent,
  DocgeniBuiltInModule,
  DocgeniPagesModule,
  DocgeniSharedModule,
  DocgeniTemplateModule,
  DocgeniTheme,
  ExampleIsolatedViewerComponent,
  ExampleLoader,
  ExampleRendererComponent,
  ExampleViewerComponent,
  FooterComponent,
  GlobalContext,
  HeroActionClassPipe,
  HighlightPipe,
  HomeComponent,
  IconComponent,
  IsComponentDocPipe,
  IsModeFullPipe,
  IsModeLitePipe,
  IsNgContentChildKindPipe,
  LabelComponent,
  LocalesSelectorComponent,
  LogoComponent,
  NavbarComponent,
  NavigationService,
  PageTitleService,
  PropertyNamePipe,
  RootComponent,
  RouterResetService,
  SearchComponent,
  SidebarComponent,
  SourceCodeComponent,
  TableOfContentsComponent,
  ThemesSelectorComponent,
  TranslatePipe,
  addBuiltInComponents,
  getBuiltInComponents,
  initializeDocgeniSite,
  routes,
  setBuiltInComponents
};
//# sourceMappingURL=@docgeni_template.js.map
