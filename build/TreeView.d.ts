import React from "react";
export interface TreeViewProps {
    /** Show a border around the entire tree */
    showBorder?: boolean;
    /** Enable <details>/<summary> built-in collapse styling */
    isCollapse?: boolean;
    /** Connector line style */
    lineType?: "none" | "solid" | "dotted" | "rounded";
    /** Connector line color */
    lineColor?: string;
    /** Tree children (TreeViewItem nodes) */
    children?: React.ReactNode;
    className?: string;
}
export declare const TreeView: React.FC<TreeViewProps>;
export default TreeView;
