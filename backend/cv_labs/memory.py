import gc


def release_heavy_models(keep: str = "") -> None:
    """Release cached ML/DL models from other labs to stay within 512 MB RAM."""
    changed = False

    if keep != "lab5":
        from . import lab5
        if lab5._DATASET_CACHE is not None or lab5._MODEL_CACHE is not None:
            lab5._DATASET_CACHE = None
            lab5._MODEL_CACHE = None
            changed = True

    if keep != "lab6":
        from . import lab6
        if lab6._YOLO_MODEL is not None:
            lab6._YOLO_MODEL = None
            lab6._YOLO_MODEL_NAME = None
            changed = True

    if keep != "lab7":
        from . import lab7
        if lab7._DEEPLAB_MODEL is not None or lab7._DEEPLAB_PREPROCESS is not None:
            lab7._DEEPLAB_MODEL = None
            lab7._DEEPLAB_PREPROCESS = None
            changed = True

    if changed:
        gc.collect()
