"use client";

import { memo } from "react";
import { shallow } from "@liveblocks/react/suspense";

import {
  useOthers,
  useOthersConnectionIds,
} from "@liveblocks/react/suspense";

import { colorToCss } from "@/lib/utils";

import { Cursor } from "./cursor";
import { Path } from "./path";

const Cursors = () => {
  const ids = useOthersConnectionIds();

  return (
    <>
      {ids.map((connectionId) => (
        <Cursor
          key={connectionId}
          connectionId={connectionId}
        />
      ))}
    </>
  );
};

const Drafts = () => {
  const others = useOthers(
    (others) =>
      others.map((other) => ({
        connectionId: other.connectionId,
        pencilDraft: other.presence.pencilDraft,
        penColor: other.presence.penColor,
      })),
    shallow
  );

  return (
    <>
      {others.map((other) => {
        if (!other.pencilDraft) return null;

        return (
          <Path
            key={other.connectionId}
            x={0}
            y={0}
            points={other.pencilDraft}
            fill={
              other.penColor
                ? colorToCss(other.penColor)
                : "#000"
            }
          />
        );
      })}
    </>
  );
};

export const CursorsPresence = memo(() => {
  return (
    <>
      <Drafts />
      <Cursors />
    </>
  );
});

CursorsPresence.displayName = "CursorsPresence";




// "use client";

// import { memo } from "react";
// import { shallow } from "@liveblocks/client";

// import {
//   useOthers,
//   useOthersConnectionIds,
// } from "@liveblocks/react/suspense";

// import { colorToCss } from "@/lib/utils";

// import { Cursor } from "./cursor";
// import { Path } from "./path";

// const Cursors = () => {
//   const ids = useOthersConnectionIds();

//   return (
//     <>
//       {ids.map((connectionId) => (
//         <Cursor
//           key={connectionId}
//           connectionId={connectionId}
//         />
//       ))}
//     </>
//   );
// };

// const Drafts = () => {
//   const others = useOthersMapped((other) => ({
//     pencilDraft: other.presence.pencilDraft,
//     penColor: other.presence.penColor,
//   }), shallow);

//   return (
//     <>
//       {others.map(([key, other]) => {
//         if (other.pencilDraft) {
//           return (
//             <Path
//               key={key}
//               x={0}
//               y={0}
//               points={other.pencilDraft}
//               fill={other.penColor ? colorToCss (other.penColor) : "#000"}
//             />
//           );
//         }

//         return null;
//       })}
//     </>
//   )
// }

// export const CursorsPresence = memo(() => {
//   return (
//     <>
//       <Drafts />
//       <Cursors />
//     </>
//   );
// });

// CursorsPresence.displayName = "CursorsPresence";