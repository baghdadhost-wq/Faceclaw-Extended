import unittest
from importlib.machinery import SourceFileLoader
from pathlib import Path
check = SourceFileLoader("check_header", str(Path(__file__).with_name("check-extended-ios-header.py"))).load_module().check
class HeaderTest(unittest.TestCase):
    def test_kotlin_export_attributes(self):
        check('''@interface FaceclawKitIosTextureFrame : NSObject
@property (readonly) NSData *pixels __attribute__((swift_name("pixels")));
@property (readonly) int32_t width __attribute__((swift_name("width")));
@property (readonly) int32_t height __attribute__((swift_name("height")));
@end''')
    def test_missing_property(self):
        with self.assertRaises(ValueError):
            check('@interface FaceclawKitIosTextureFrame : NSObject\n@property int width;\n@end')
    def test_wrong_class(self):
        with self.assertRaises(ValueError):
            check('@interface Other : NSObject\n@property int width;\n@end')
if __name__ == "__main__":
    unittest.main()
