import svgPaths from "./svg-i5boo2ndtw";
type StatusBarProps = {
  className?: string;
  property1?: "Light bg";
};

function StatusBar({ className, property1 = "Light bg" }: StatusBarProps) {
  return (
    <div className={className || "h-[44px] overflow-clip relative w-[390px]"}>
      <div className="absolute h-[30px] left-0 right-0 top-0" data-name="Notch" />
      <div className="absolute content-stretch flex gap-[4px] items-center right-[14px] top-[16px]" data-name="Status Icons">
        <div className="h-[14px] relative shrink-0 w-[20px]" data-name="Network Signal / Light">
          <div className="absolute inset-[28.57%_30%_14.29%_55%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="8" preserveAspectRatio="none" viewBox="0 0 3 8" width="3">
              <path clipRule="evenodd" d={svgPaths.p383d5700} fill="black" fillRule="evenodd" id="Path" />
            </svg>
          </div>
          <div className="absolute inset-[42.86%_52.5%_14.29%_32.5%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="6" preserveAspectRatio="none" viewBox="0 0 3 6" width="3">
              <path clipRule="evenodd" d={svgPaths.p28546400} fill="black" fillRule="evenodd" id="Path" />
            </svg>
          </div>
          <div className="absolute bottom-[14.29%] left-[10%] right-3/4 top-[53.57%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="4.5" preserveAspectRatio="none" viewBox="0 0 3 4.5" width="3">
              <path clipRule="evenodd" d={svgPaths.p129e3f40} fill="black" fillRule="evenodd" id="Path" />
            </svg>
          </div>
          <div className="absolute inset-[14.29%_7.5%_14.29%_77.5%]" data-name="Empty Bar">
            <svg className="absolute block inset-0 size-full" fill="none" height="10" preserveAspectRatio="none" viewBox="0 0 3 10" width="3">
              <path clipRule="evenodd" d={svgPaths.p3636b500} fill="#A4A9B3" fillOpacity="0.6" fillRule="evenodd" id="Empty Bar" />
            </svg>
          </div>
          <div className="absolute inset-[28.57%_30%_14.29%_55%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="8" preserveAspectRatio="none" viewBox="0 0 3 8" width="3">
              <path clipRule="evenodd" d={svgPaths.p383d5700} fill="black" fillRule="evenodd" id="Path" />
            </svg>
          </div>
          <div className="absolute inset-[42.86%_52.5%_14.29%_32.5%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="6" preserveAspectRatio="none" viewBox="0 0 3 6" width="3">
              <path clipRule="evenodd" d={svgPaths.p28546400} fill="black" fillRule="evenodd" id="Path" />
            </svg>
          </div>
          <div className="absolute bottom-[14.29%] left-[10%] right-3/4 top-[53.57%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="4.5" preserveAspectRatio="none" viewBox="0 0 3 4.5" width="3">
              <path clipRule="evenodd" d={svgPaths.p129e3f40} fill="black" fillRule="evenodd" id="Path" />
            </svg>
          </div>
        </div>
        <div className="h-[14px] relative shrink-0 w-[16px]" data-name="WiFi Signal / Light">
          <div className="absolute inset-[63.85%_35.56%_14.29%_37.11%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="3.06041" preserveAspectRatio="none" viewBox="0 0 4.37186 3.06041" width="4.37186">
              <path d={svgPaths.p1da632f0} fill="black" id="Path" />
            </svg>
          </div>
          <div className="absolute inset-[39.07%_20.1%_37.26%_21.66%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="3.31425" preserveAspectRatio="none" viewBox="0 0 9.3198 3.31425" width="9.3198">
              <path d={svgPaths.p2307b100} fill="black" id="Path" />
            </svg>
          </div>
          <div className="absolute inset-[14.29%_4.69%_54.84%_6.25%]" data-name="Path">
            <svg className="absolute block inset-0 size-full" fill="none" height="4.32259" preserveAspectRatio="none" viewBox="0 0 14.25 4.32259" width="14.25">
              <path d={svgPaths.p392f1a00} fill="black" id="Path" />
            </svg>
          </div>
        </div>
        <div className="h-[14px] relative shrink-0 w-[25px]" data-name="Battery / Light">
          <div className="absolute h-[4px] left-[24px] top-[5px] w-px">
            <svg className="absolute block inset-0 size-full" fill="none" height="4" preserveAspectRatio="none" viewBox="0 0 1 4" width="1">
              <path d={svgPaths.p16442180} fill="#A4A9B3" fillOpacity="0.6" id="Rectangle 23" />
            </svg>
          </div>
          <div className="absolute h-[12px] left-0 top-px w-[23px]" data-name="Rectangle 21 (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 23 12" width="23">
              <path clipRule="evenodd" d={svgPaths.p48c4400} fill="#A4A9B3" fillOpacity="0.6" fillRule="evenodd" id="Rectangle 21 (Stroke)" />
            </svg>
          </div>
          <div className="-translate-y-1/2 absolute bg-black h-[8px] left-[2px] rounded-[1px] top-1/2 w-[19px]" />
        </div>
      </div>
      <div className="absolute right-[71px] size-[6px] top-[8px]" data-name="Indicator" />
      <div className="absolute content-stretch flex flex-col items-start justify-center left-[21px] overflow-clip py-[3px] rounded-[20px] top-[12px] w-[54px]" data-name="Time / Light">
        <div className="content-stretch flex flex-col items-start py-[2px] relative shrink-0 w-full" data-name="9:41">
          <div className="h-[11.089px] relative shrink-0 w-[28.426px]" data-name="9:41">
            <svg className="absolute block inset-0 size-full" fill="none" height="11.0889" preserveAspectRatio="none" viewBox="0 0 28.4262 11.0889" width="28.4262">
              <g id="9:41">
                <path d={svgPaths.p1218b780} fill="black" />
                <path d={svgPaths.p25dc35c0} fill="black" />
                <path d={svgPaths.p38b62380} fill="black" />
                <path d={svgPaths.p3a930400} fill="black" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[24px] items-center left-[calc(50%-0.5px)] top-[calc(50%+0.5px)] w-[201px]">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#33373d] text-[26px] text-center w-[min-content]">
        <p className="leading-[32px]">User working on the task</p>
      </div>
      <div className="flex h-[201px] items-center justify-center relative shrink-0 w-0">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[201px]">
            <div className="absolute inset-[-7.36px_-0.5%_-7.36px_0]">
              <svg className="block size-full" fill="none" height="14.7279" preserveAspectRatio="none" viewBox="0 0 202 14.7279" width="202">
                <path d={svgPaths.p37117100} fill="black" id="Arrow 1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#33373d] text-[26px] text-center w-[min-content]">
        <p className="leading-[32px]">Task Completed</p>
      </div>
    </div>
  );
}

export default function Component3TaskInProgress() {
  return (
    <div className="bg-white relative size-full" data-name="3 - Task in progress">
      <StatusBar className="absolute bottom-0 h-[844px] left-0 pointer-events-none top-0" />
      <Frame />
    </div>
  );
}